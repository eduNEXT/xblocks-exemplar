"""Grid-wide highlight placement is preserved across Studio and learner views."""

import json
from unittest.mock import patch

import pytest
from webob import Request

from card_grid_block.tests.test_card_grid_block import make_block


def save(block, **settings):
    payload = {
        "displayName": "Highlights",
        "description": "",
        "footerDescription": "",
        "cards": block.cards,
        "orientation": "VERTICAL",
        **settings,
    }
    return block.studio_save(
        Request.blank("/", method="POST", body=json.dumps(payload).encode())
    )


@pytest.mark.parametrize(
    "settings, expected",
    [
        ({}, "bottom"),
        ({"highlightPosition": "top"}, "top"),
        ({"highlightPosition": "top", "orientation": "HORIZONTAL"}, "top"),
    ],
)
def test_highlight_position_round_trip(settings, expected):
    block = make_block()
    with patch("card_grid_block.card_grid_block.get_xblock_config", return_value={}):
        assert save(block, **settings).status_int == 200
        for view in (block.studio_view, block.author_view, block.student_view):
            assert view().json_init_args["data"]["highlightPosition"] == expected


def test_invalid_highlight_position_does_not_save():
    block = make_block(highlight_position="top")
    assert save(block, highlightPosition="left").status_int == 400
    assert block.highlight_position == "top"
    assert block.display_name == "Card Grid"


def test_unsaved_block_defaults_to_bottom():
    block = make_block()
    with patch("card_grid_block.card_grid_block.get_xblock_config", return_value={}):
        assert (
            block.studio_view().json_init_args["data"]["highlightPosition"] == "bottom"
        )
