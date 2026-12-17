"""
Types for the Card Carousel XBlock.

Developer Note [IMPORTATNT]
---------------------------
These need to be in sync with the frontend types. Update the corresponding
types in the `frontend/src/card/card-crousel/types.ts` file, when making changes here.
"""

import json
from importlib.resources import files
from typing import Annotated, Any, Literal

from pydantic import (
    BaseModel,
    BeforeValidator,
    Field,
    StringConstraints,
    ValidationInfo,
    field_validator,
    model_validator,
)
from exemplar_common.card_types import CardData, Orientation


MATERIAL_ICONS = frozenset(
    json.loads(
        files("exemplar_common")
        .joinpath("material_icons.json")
        .read_text(encoding="utf-8")
    )
)


def normalize_image_position(value: Any) -> Any:
    """Accept early Left/Right payloads without rewriting stored content on reads."""
    if value == "left":
        return "start"
    if value == "right":
        return "end"
    return value


ImagePosition = Annotated[
    Literal["start", "end"], BeforeValidator(normalize_image_position)
]


def normalize_card_orientation(data: Any, fallback: Any = None) -> Any:
    """Copy legacy input without mutating stored data; validate values afterwards."""
    if isinstance(data, dict) and data.get("orientation") is None:
        return {
            **data,
            "orientation": fallback if fallback is not None else Orientation.HORIZONTAL,
        }
    return data


class Eyebrow(BaseModel):
    """The optional label shown above a Carousel card's title."""

    text: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
    icon: str

    @field_validator("icon")
    @classmethod
    def validate_icon(cls, icon: str) -> str:
        if icon not in MATERIAL_ICONS:
            raise ValueError("Choose an eyebrow icon from the icon catalog.")
        return icon


class CarouselCardData(CardData):
    """
    Card data for carousel cards, including each card's layout orientation.
    """

    orientation: Orientation
    eyebrow: Eyebrow | None = Field(
        default=None, exclude_if=lambda value: value is None
    )

    @field_validator("eyebrow", mode="before")
    @classmethod
    def omit_blank_eyebrow(cls, value: Any) -> Any:
        if isinstance(value, dict) and all(
            isinstance(part, str) and not part.strip()
            for part in (value.get("text", ""), value.get("icon", ""))
        ):
            return None
        return value

    @model_validator(mode="before")
    @classmethod
    def resolve_orientation(cls, data: Any, info: ValidationInfo) -> Any:
        return normalize_card_orientation(data, (info.context or {}).get("orientation"))

    def searchable_text(self) -> str:
        text = super().searchable_text()
        if self.eyebrow:
            return f"{self.eyebrow.text} {text}"
        return text


class InitData(BaseModel):
    """
    Model that defines the complete data that's passed to the frontend.
    """

    # List of cards in the carousel
    cards: list[CarouselCardData] = Field(min_length=1)

    # Title shown on top of the carousel
    displayName: str

    # Deprecated: accepted as a legacy migration fallback, but not dumped/saved.
    orientation: Orientation | None = Field(default=None, exclude=True)

    @model_validator(mode="before")
    @classmethod
    def normalize_legacy_cards(cls, data: Any, info: ValidationInfo) -> Any:
        if not isinstance(data, dict):
            return data
        fallback = data.get("orientation")
        if fallback is None:
            fallback = (info.context or {}).get("orientation")
        if fallback is None:
            fallback = Orientation.HORIZONTAL
        cards = data.get("cards")
        if not isinstance(cards, list):
            return data  # Let normal validation report malformed input.
        return {
            **data,
            "cards": [normalize_card_orientation(card, fallback) for card in cards],
        }

    # Background color for the block
    backgroundColor: str = "#FFFFFF"

    imagePosition: ImagePosition = "start"
