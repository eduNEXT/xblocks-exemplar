"""Content saved with the removed card numbering setting must still load."""

from io import BytesIO

from xblock.test.toy_runtime import ToyRuntime

from .test_orientation_compatibility import block, card, save


def test_studio_save_accepts_legacy_numbering_flag():
    instance = block()
    payload = {"displayName": "Old", "cards": [card()], "disableNumbering": True}
    assert save(instance, payload).status_int == 200
    assert "disableNumbering" not in instance._card_view_data()


def test_legacy_xml_with_numbering_attribute_imports_and_exports_without_it():
    runtime = ToyRuntime()
    usage = runtime.parse_xml_string(
        '<card_carousel display_name="Old" disable_numbering="true" />'
    )
    instance = runtime.get_block(usage)
    assert instance.display_name == "Old"
    output = BytesIO()
    runtime.export_to_xml(instance, output)
    assert b"disable_numbering" not in output.getvalue()
