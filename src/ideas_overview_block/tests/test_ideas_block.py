import json
from io import BytesIO
from typing import Literal

import pytest
from pydantic import ValidationError
from webob import Request
from xblock.exceptions import JsonHandlerError
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from ideas_overview_block import IdeasOverviewBlock
from ideas_overview_block.types import Content


def make_request(
    method: Literal[
        "GET",
        "HEAD",
        "POST",
        "PUT",
        "DELETE",
        "CONNECT",
        "OPTIONS",
        "TRACE",
        "PATCH",
    ],
    data,
) -> Request:
    """Make a webob JSON Request"""
    request = Request.blank("/")
    request.method = method
    data = json.dumps(data).encode("utf-8") if data is not None else b""
    request.body = data
    return request


def make_block(**fields: str) -> IdeasOverviewBlock:
    """Build a block with specific fields set."""
    scope_ids = ScopeIds("1", "2", "3", "4")
    return IdeasOverviewBlock(
        ToyRuntime(),
        scope_ids=scope_ids,
        field_data=DictFieldData(data=fields),
    )


def get_student_content(block: IdeasOverviewBlock) -> str:
    """Get the contents of a student render for a block."""
    frag = block.student_view()
    as_dict = frag.to_dict()
    return as_dict["content"]


def get_studio_content(block: IdeasOverviewBlock) -> str:
    """Get the contents of a studio render for a block."""
    frag = block.studio_view()
    as_dict = frag.to_dict()
    return as_dict["content"]


def get_author_content(block: IdeasOverviewBlock) -> str:
    """Get the contents of a author render (student view preview in studio) for a block."""
    frag = block.author_view()
    as_dict = frag.to_dict()
    return as_dict["content"]


def test_block_html():
    """Test that the block with defaults render as expected.

    The rendering is very barebones; most of the UI is built with react.
    """
    block = make_block()
    content = get_student_content(block)
    assert content == ""


def test_block_html_studio():
    """Test that the block with defaults render as expected.

    The rendering is very barebones; most of the UI is built with react.
    """
    block = make_block()
    content = get_studio_content(block)
    assert "editor-with-buttons" in content


def test_block_html_author():
    """Test that the block with defaults render as expected.

    The rendering is very barebones; most of the UI is built with react.
    """
    block = make_block()
    content = get_author_content(block)
    assert content == ""


def test_block_html_studio_broken_data():
    """Test that the block raises an error if broken data is provided."""
    block = make_block(display_name="hello", content={"invalid": "random data data"})
    with pytest.raises(JsonHandlerError):
        get_studio_content(block)


def test_block_update_data():
    """Test that we can update data via the studio_save handler"""
    block = make_block(
        display_name="test",
        content={
            "header": "<p>The original header</p>",
            "footer": "<b>The footer</b>",
            "ideas": [
                {
                    "title": "the title",
                    "points": [
                        "point 1",
                        "<i>point 2</i>",
                    ],
                }
            ],
        },
    )

    assert block.content["header"] == "<p>The original header</p>"

    response = block.handle(
        "studio_save",
        make_request(
            "POST",
            {
                "displayName": "test",
                "content": {
                    "header": "<p>The new header</p><script src='evil();' />",
                    "footer": "<b>The footer</b>",
                    "ideas": [
                        {
                            "title": "the title",
                            "points": [
                                "point 1",
                                "<em>point 2<marquee>text</marquee></em>",
                            ],
                        }
                    ],
                },
                "backgroundColor": "#AABBCC",
            },
        ),
    )

    assert response.status == "200 OK"
    assert b"success" in response.body

    # verify html is sanitised
    assert block.content["header"] == "<p>The new header</p>"
    assert block.content["ideas"][0]["title"] == "the title"
    assert block.content["ideas"][0]["points"][1] == "<em>point 2text</em>"
    assert block.background_color == "#AABBCC"


def test_block_update_data_reject_invalid():
    """Test that updating invalid data via the studio_save handler fails and does not update data."""
    block = make_block()

    response = block.handle(
        "studio_save",
        make_request(
            "POST",
            {
                "displayName": "test",
                "content": {
                    "header": "foo",
                    "footer": "bar",
                    "ideas": "a random string",
                },
                "backgroundColor": "#AABBCC",
            },
        ),
    )

    assert response.status == "400 Bad Request"
    assert b"should be a valid list" in response.body

    # assert the changes haven't been persisted
    assert block.background_color == "#FFFFFF"


def test_workbench_scenarios():
    """Basic test to verify workbench scenario loading doesn't raise an error."""
    scenarios = IdeasOverviewBlock.workbench_scenarios()
    assert isinstance(scenarios, list)
    assert len(scenarios) > 0


def test_index_dictionary():
    """Header, footer and idea text are indexed as plain text."""
    block = make_block(
        display_name="Ideas",
        content={
            "header": "<p><b>Ideas</b> in this section</p>",
            "footer": "<p>Consider <b>these</b>.</p>",
            "ideas": [
                {"title": "Idea 1", "points": ["<b>First:</b> point", "second point"]},
                {"title": "Idea 2", "points": ["<i>another</i> point"]},
            ],
        },
    )

    result = block.index_dictionary()

    assert result["content_type"] == "Ideas Overview"
    assert result["content"]["display_name"] == "Ideas"
    content = result["content"]["ideas_overview_content"]
    assert "Ideas in this section" in content
    assert "Consider these" in content
    assert "Idea 1" in content
    assert "First: point" in content
    assert "second point" in content
    assert "another point" in content


def test_index_dictionary_malformed_content():
    """Malformed content is ignored rather than breaking indexing."""
    block = make_block(display_name="test", content={})

    result = block.index_dictionary()

    assert result["content"]["ideas_overview_content"] == ""


def export_and_import(block: IdeasOverviewBlock) -> IdeasOverviewBlock:
    """Export a block to OLX and import it back, as a course round-trip does."""
    block.save()
    output = BytesIO()
    block.runtime.export_to_xml(block, output)
    usage_id = block.runtime.parse_xml_string(output.getvalue())
    return block.runtime.get_block(usage_id)


def make_exportable_block(**fields) -> IdeasOverviewBlock:
    """Build a block whose type name matches its entry point, so it can be imported."""
    return IdeasOverviewBlock(
        ToyRuntime(),
        scope_ids=ScopeIds("user", "ideas_overview", "definition", "usage"),
        field_data=DictFieldData(data=fields),
    )


def test_course_round_trip_keeps_edited_block():
    """An edited block survives a course export and import unchanged."""
    content = Content(
        header='<p><strong>Educación & evaluación</strong> "clave"</p>',
        footer="<p>Consider these.</p>",
        ideas=[{"title": 'Q&A: "why"', "points": ["<em>First:</em> qué & cómo 🎉"]}],
    ).model_dump()
    block = make_exportable_block(
        display_name="My ideas", content=content, background_color="#AABBCC"
    )

    imported = export_and_import(block)

    assert imported.content == content
    assert imported.display_name == "My ideas"
    assert imported.background_color == "#AABBCC"


def test_course_round_trip_keeps_unedited_block():
    """A block that was never edited can also be exported and imported."""
    block = make_exportable_block()

    imported = export_and_import(block)

    assert imported.content == IdeasOverviewBlock.content.default


@pytest.mark.parametrize("text", ["{not json", '{"a": 1}'])
def test_import_rejects_invalid_content(text):
    """Invalid content in the OLX raises instead of being replaced by the default."""
    with pytest.raises(ValidationError):
        ToyRuntime().parse_xml_string(f"<ideas_overview>{text}</ideas_overview>")


def test_export_rejects_invalid_content():
    """Invalid content is never written to the OLX."""
    block = make_exportable_block(content={"a": 1})

    with pytest.raises(ValidationError):
        block.runtime.export_to_xml(block, BytesIO())
