"""Image sizes survive the public Grid save/read and JSON contracts."""

import json
from unittest.mock import patch

import pytest
from webob import Request

from card_grid_block.tests.test_card_grid_block import make_block
from card_grid_block.types import InitData


@pytest.mark.parametrize(
    "image_fields, orientation, background, expected_size",
    [
        pytest.param({}, "VERTICAL", False, "1/3", id="omitted-default"),
        pytest.param({"size": "1/3"}, "VERTICAL", False, "1/3", id="one-third"),
        pytest.param({"size": "2/3"}, "VERTICAL", False, "2/3", id="two-thirds"),
        pytest.param(
            {"size": "2/3"}, "HORIZONTAL", False, "2/3", id="horizontal-retains-size"
        ),
        pytest.param(
            {"size": "2/3"}, "VERTICAL", True, "2/3", id="background-retains-size"
        ),
    ],
)
def test_save_and_reopen_image_size(
    image_fields, orientation, background, expected_size
):
    block = make_block()
    payload = {
        "displayName": "Image sizes",
        "description": "",
        "footerDescription": "",
        "orientation": orientation,
        "cards": [
            {
                "id": 1,
                "name": "Photo",
                "title": "Photo",
                "secondaryContent": {
                    "kind": "IMAGE",
                    "location": "https://example.com/photo.svg",
                    "altText": "Landscape",
                    "useAsBackground": background,
                    **image_fields,
                },
            }
        ],
    }
    request = Request.blank("/", method="POST", body=json.dumps(payload).encode())
    assert block.studio_save(request).status_int == 200

    with patch("card_grid_block.card_grid_block.get_xblock_config", return_value={}):
        for view in (block.studio_view, block.author_view, block.student_view):
            data = view().json_init_args["data"]
            image = data["cards"][0]["secondaryContent"]
            assert image["size"] == expected_size
            assert image["useAsBackground"] is background
            exported = InitData.model_validate_json(json.dumps(data)).model_dump()
            assert exported["cards"][0]["secondaryContent"]["size"] == expected_size


@pytest.mark.parametrize("invalid_size", ["1/2", None, 2])
def test_invalid_size_is_rejected_without_saving(invalid_size):
    block = make_block()
    original = list(block.cards)
    payload = {
        "displayName": "Invalid size",
        "description": "",
        "footerDescription": "",
        "orientation": "VERTICAL",
        "cards": [
            {
                **original[0],
                "secondaryContent": {
                    **original[0]["secondaryContent"],
                    "size": invalid_size,
                },
            }
        ],
    }
    request = Request.blank("/", method="POST", body=json.dumps(payload).encode())
    assert block.studio_save(request).status_int == 400
    assert block.cards == original
