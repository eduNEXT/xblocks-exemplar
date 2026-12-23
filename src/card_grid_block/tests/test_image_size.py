"""Invalid image sizes are rejected by the Grid save contract."""

import json

import pytest
from webob import Request

from card_grid_block.tests.test_card_grid_block import make_block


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
