import json

import pytest
from django.test import override_settings
from webob import Request
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from cover_block import CoverBlock


def make_block(**fields: str) -> CoverBlock:
    """Build a block with specific fields set."""
    scope_ids = ScopeIds("1", "2", "3", "4")
    return CoverBlock(
        ToyRuntime(), scope_ids=scope_ids, field_data=DictFieldData(data=fields)
    )


def make_post_request(
    data,
) -> Request:
    """Make a webob JSON Request"""
    request = Request.blank("/")
    request.method = "POST"
    data = json.dumps(data).encode("utf-8") if data is not None else b""
    request.body = data
    return request


def get_student_content(block: CoverBlock) -> str:
    """Get the contents of a student render for a block."""
    frag = block.student_view()
    as_dict = frag.to_dict()
    return as_dict["content"]


def test_contents_output():
    """
    Test that the render cycle works.
    """
    block = make_block()
    content = get_student_content(block)
    assert content


def test_save_block_invalid():
    """
    Test that we reject invalid updates.
    """
    block = make_block()
    result = block.handle(
        "studio_save",
        make_post_request(
            {
                "beep": "boop",
            }
        ),
    )
    assert result.status_code == 400
    assert "error" in json.loads(result.body)


def test_save_block_valid():
    """
    Test that we can update the block's fields.
    """
    block = make_block()
    revised = block.field_data()
    revised["display_name"] = "Beep"
    result = block.handle("studio_save", make_post_request(revised))
    assert result.status_code == 200
    assert block.display_name == "Beep"


def test_save_image_position():
    """
    Test that we can save image_position field.
    """
    block = make_block()
    revised = block.field_data()
    revised["image_position"] = "left"
    result = block.handle("studio_save", make_post_request(revised))
    assert result.status_code == 200
    assert block.image_position == "left"


@override_settings(COVERBLOCK_DEFAULT_MEDIA_URL="https://openedx.org/logo.png")
def test_override_default_image():
    """
    Test that the Django setting to override images works.
    """
    block = make_block()
    assert "openedx.org/logo.png" in block.field_data()["media_url"]


def test_index_dictionary():
    """The block's learner-visible text is indexed as plain text."""
    block = make_block(
        main_header="<b>Neural</b> Function",
        subheader="How neurons communicate",
        description="A descriptive <i>paragraph.</i>",
    )

    result = block.index_dictionary()

    assert result["content_type"] == "Cover"
    assert result["content"]["display_name"] == "Cover"
    assert result["content"]["cover_block_content"] == (
        "Neural Function How neurons communicate A descriptive paragraph."
    )


@pytest.mark.parametrize("position", ["top", "bottom", "left", "right", "center"])
def test_separator_description_alignment(position):
    block = make_block(variant="separator")
    data = block.field_data()
    assert data["description_alignment"] == "center"
    data["description_alignment"] = position
    result = block.handle("studio_save", make_post_request(data))
    assert result.status_code == 200
    assert block.field_data()["description_alignment"] == position


def test_legacy_separator_without_alignment():
    block = make_block(variant="separator")
    data = block.field_data()
    data.pop("description_alignment", None)
    result = block.handle("studio_save", make_post_request(data))
    assert result.status_code == 200
    assert block.field_data()["description_alignment"] == "center"


def test_invalid_alignment_does_not_replace_saved_position():
    block = make_block(variant="separator", description_alignment="left")
    data = {**block.field_data(), "description_alignment": "diagonal"}
    result = block.handle("studio_save", make_post_request(data))
    assert result.status_code == 400
    assert block.field_data()["description_alignment"] == "left"
