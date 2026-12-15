"""Type definitions and Pydantic models"""

from enum import Enum
from typing import Annotated, Literal

from pydantic import AfterValidator, BaseModel, ConfigDict, Field

from exemplar_common.utils import sanitise_simple_html

WorkbenchScenario = tuple[str, str]

# The types in this file are synced to frontend/src/two-column-block/apiTypes.ts using pydantic2ts.

# NOTE: we're using camelCase rather than snake_case here to match up with the frontend types.
# We could use Pydantic alias generators ( https://stackoverflow.com/a/77424889 ), but it's not that important (yet).


# ratios are designed to work well with the Bootstrap 12 column grid.
class Ratio(Enum):
    NineThree = "9:3"
    EightFour = "8:4"
    SevenFive = "7:5"
    SixSix = "6:6"
    FiveSeven = "5:7"
    FourEight = "4:8"
    ThreeNine = "3:9"


class ColumnOrder(Enum):
    leftAboveRight = "leftAboveRight"
    rightAboveLeft = "rightAboveLeft"


class BottomRowOrder(Enum):
    ImageText = "imageText"
    TextImage = "textImage"


# https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items
# https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align
# https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-content
class Alignment(Enum):
    Start = "start"
    Center = "center"
    End = "end"


class FontSize(Enum):
    Small = "small"
    Large = "large"


class LessonInfo(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    id: str  # a lesson id or number - eg. 4.1.1
    title: str

    def searchable_text(self) -> str:
        """Learner-visible text; the lesson id is not indexed."""
        return self.title


class ExtendedLessonInfo(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    id: str  # a lesson id or number - eg. 4.1.1
    title: str
    url: str

    def searchable_text(self) -> str:
        """Learner-visible text; the id and url are not indexed."""
        return self.title


class ImageInfo(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    url: str
    decorative: bool  # if decorative, doesn't need alt text
    alt: str
    onClickUrl: str

    def searchable_text(self) -> str:
        """Learner-visible text; the URL is not indexed."""
        return "" if self.decorative else self.alt


class ImageGridText(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    content: str
    alignment: Alignment
    fontSize: FontSize
    backgroundColor: str
    color: str

    def searchable_text(self) -> str:
        """Learner-visible text; style settings are not indexed."""
        return self.content


class TextLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["text"]
    content: Annotated[str, AfterValidator(sanitise_simple_html)]
    verticalAlignment: Alignment

    def searchable_text(self) -> str:
        """Learner-visible text for search indexing."""
        return self.content


class LessonListLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["lessonList"]
    title: str
    text: str
    lessons: list[LessonInfo]

    def searchable_text(self) -> str:
        """Learner-visible text for search indexing."""
        return " ".join(
            [
                self.title,
                self.text,
                *(lesson.searchable_text() for lesson in self.lessons),
            ]
        )


class LessonIntroLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["lessonIntro"]
    title: str
    summary: str
    lesson: ExtendedLessonInfo
    showStartLessonButton: bool
    previousLesson: (
        ExtendedLessonInfo | None
    )  # presence of a value here implies the 'previous lesson' button is to be shown

    def searchable_text(self) -> str:
        """Learner-visible text for search indexing."""
        return " ".join(
            [
                self.title,
                self.summary,
                self.lesson.title,
                self.previousLesson.title if self.previousLesson else "",
            ]
        ).strip()


class ImageGridLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["imageGrid"]
    featuredImage: ImageInfo
    bottomImage: ImageInfo
    text: ImageGridText
    bottomRowOrder: BottomRowOrder

    def searchable_text(self) -> str:
        """Learner-visible text for search indexing."""
        return " ".join(
            [
                self.featuredImage.searchable_text(),
                self.bottomImage.searchable_text(),
                self.text.searchable_text(),
            ]
        )


class ImageLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["image"]
    url: str
    decorative: bool  # if decorative, doesn't need alt text
    alt: str
    onClickUrl: str

    def searchable_text(self) -> str:
        """Learner-visible text; the URL is not indexed."""
        return "" if self.decorative else self.alt


class TextCalloutLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["textCallout"]
    content: str
    alignment: Alignment
    fontSize: FontSize
    backgroundColor: str
    color: str

    def searchable_text(self) -> str:
        """Learner-visible text; style settings are not indexed."""
        return self.content


class RawHTMLLayoutData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    kind: Literal["rawHTML"]
    # Raw HTML; not sanitised, because it's expected to be embed codes or interactive content.
    # Users are expected to take care to avoid entering unsafe code.
    html: str

    def searchable_text(self) -> str:
        """Learner-visible text. Returns the raw HTML as-is."""
        return self.html


class ColumnData(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    left: (
        TextLayoutData
        | LessonListLayoutData
        | LessonIntroLayoutData
        | ImageGridLayoutData
        | RawHTMLLayoutData
        | ImageLayoutData
        | TextCalloutLayoutData
    ) = Field(discriminator="kind")
    right: (
        TextLayoutData
        | LessonListLayoutData
        | LessonIntroLayoutData
        | ImageGridLayoutData
        | RawHTMLLayoutData
        | ImageLayoutData
        | TextCalloutLayoutData
    ) = Field(discriminator="kind")
    ratio: Ratio
    order: ColumnOrder

    def searchable_text(self) -> str:
        """Learner-visible text for search indexing."""
        return " ".join(
            [
                self.left.searchable_text(),
                self.right.searchable_text(),
            ]
        )


class Data(BaseModel):
    model_config = ConfigDict(use_enum_values=True, extra="forbid")

    displayName: str
    columns: ColumnData
    backgroundColor: str
