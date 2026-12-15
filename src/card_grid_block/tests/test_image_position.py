"""Image placement survives the public Grid save/read and JSON contracts."""

import json
from unittest.mock import patch

import pytest
from webob import Request

from card_grid_block.tests.test_card_grid_block import make_block
from card_grid_block.types import InitData


@pytest.mark.parametrize(
    "image_fields, expected, expected_background",
    [
        pytest.param({}, "start", False, id="legacy"),
        pytest.param({"position": "start"}, "start", False, id="start"),
        pytest.param({"position": "end"}, "end", False, id="end"),
        pytest.param(
            {"position": "end", "useAsBackground": True},
            "end",
            True,
            id="background-end",
        ),
    ],
)
@pytest.mark.parametrize("orientation", ["VERTICAL", "HORIZONTAL"])
def test_save_and_reopen_image_position(
    image_fields, expected, expected_background, orientation
):
    block = make_block()
    payload = {
        "displayName": "Image positions",
        "description": "",
        "footerDescription": "",
        "orientation": orientation,
        "cards": [
            {
                "id": 1,
                "name": "Image card",
                "title": "Image card",
                "secondaryContent": {
                    "kind": "IMAGE",
                    "location": "https://picsum.photos/600/400",
                    "altText": "Landscape",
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
            assert data["orientation"] == orientation
            assert data["cards"][0]["secondaryContent"]["position"] == expected
            assert (
                data["cards"][0]["secondaryContent"]["useAsBackground"]
                is expected_background
            )
            exported = InitData.model_validate_json(json.dumps(data)).model_dump()
            assert exported["cards"][0]["secondaryContent"]["position"] == expected
            assert (
                exported["cards"][0]["secondaryContent"]["useAsBackground"]
                is expected_background
            )


def test_invalid_image_position_is_rejected_without_saving():
    block = make_block()
    original = list(block.cards)
    payload = {
        "displayName": "Invalid",
        "description": "",
        "footerDescription": "",
        "orientation": "VERTICAL",
        "cards": [
            {
                **original[0],
                "secondaryContent": {
                    **original[0]["secondaryContent"],
                    "position": "bottom",
                },
            }
        ],
    }
    request = Request.blank("/", method="POST", body=json.dumps(payload).encode())
    assert block.studio_save(request).status_int == 400
    assert block.cards == original
