"""Carousel-wide image placement survives saves and course round-trips."""

from copy import deepcopy
from io import BytesIO
import json
from unittest.mock import patch

import pytest
from webob import Request
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from card_carousel import CardCarouselXBlock


def block(**fields):
    return CardCarouselXBlock(
        ToyRuntime(),
        scope_ids=ScopeIds("user", "card_carousel", "definition", "usage"),
        field_data=DictFieldData(fields),
    )


@pytest.mark.parametrize(
    "placement,expected",
    [
        ({}, "start"),
        ({"imagePosition": "start"}, "start"),
        ({"imagePosition": "end"}, "end"),
        ({"imagePosition": "left"}, "start"),
        ({"imagePosition": "right"}, "end"),
    ],
)
def test_save_and_course_round_trip(placement, expected):
    instance = block()
    payload = {"displayName": "Placement", "cards": instance.cards, **placement}
    request = Request.blank("/", method="POST", body=json.dumps(payload).encode())
    assert instance.studio_save(request).status_int == 200
    instance.save()

    output = BytesIO()
    instance.runtime.export_to_xml(instance, output)
    reloaded = instance.runtime.get_block(
        instance.runtime.parse_xml_string(output.getvalue())
    )
    with patch("card_carousel.card_carousel.get_xblock_config", return_value={}):
        data = reloaded.studio_view().json_init_args["data"]
    assert data["imagePosition"] == expected
    assert data["displayName"] == "Placement"
    assert data["cards"][0]["title"] == "Carousel Card"


@pytest.mark.parametrize("position", ["bottom", "RIGHT", "", None, 1])
def test_invalid_placement_does_not_partially_save(position):
    instance = block(display_name="Original", image_position="end")
    original_cards = deepcopy(instance.cards)
    payload = {
        "displayName": "Changed",
        "cards": instance.cards,
        "imagePosition": position,
    }
    request = Request.blank("/", method="POST", body=json.dumps(payload).encode())
    assert instance.studio_save(request).status_int == 400
    assert instance.display_name == "Original"
    assert instance.image_position == "end"
    assert instance.cards == original_cards


@pytest.mark.parametrize("view", ["studio_view", "author_view", "student_view"])
def test_legacy_views_default_start_without_writing_storage(view):
    instance = block()
    instance.save()
    original = deepcopy(instance._field_data._data)
    with patch("card_carousel.card_carousel.get_xblock_config", return_value={}):
        data = getattr(instance, view)().json_init_args["data"]
    assert data["imagePosition"] == "start"
    assert instance._field_data._data == original


def test_json_schema_describes_carousel_wide_placement():
    schema = block().json_schema(Request.blank("/")).json
    assert schema["properties"]["imagePosition"]["enum"] == ["start", "end"]
    assert schema["properties"]["imagePosition"]["default"] == "start"


@pytest.mark.parametrize("stored,expected", [("left", "start"), ("right", "end")])
def test_early_stored_placement_is_normalized_without_writing(stored, expected):
    instance = block(image_position=stored)
    instance.save()
    original = deepcopy(instance._field_data._data)
    with patch("card_carousel.card_carousel.get_xblock_config", return_value={}):
        data = instance.studio_view().json_init_args["data"]
    assert data["imagePosition"] == expected
    assert instance.image_position == stored
    assert instance._field_data._data == original
