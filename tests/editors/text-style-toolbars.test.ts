import { FontColor } from '@ckeditor/ckeditor5-font';
import { Underline } from '@ckeditor/ckeditor5-basic-styles';
import { ConstrainedEditor, FullEditor } from '../../src/op-ckeditor';
import { builtinPlugins } from '../../src/op-plugins';

function toolbarItems(editor: typeof FullEditor) {
	return (editor.defaultConfig!.toolbar as { items: string[] }).items;
}

describe('Text style buttons', () => {
	it('loads the underline and font colour plugins', () => {
		expect(builtinPlugins).toEqual(expect.arrayContaining([Underline, FontColor]));
	});

	it.each([
		['full', FullEditor],
		['constrained', ConstrainedEditor],
	])('places underline and colour after italic in the %s editor', (_name, editor) => {
		const items = toolbarItems(editor);
		const italic = items.indexOf('italic');
		expect(items.slice(italic, italic + 3)).toEqual(['italic', 'underline', 'fontColor']);
	});

	it('offers only the theme-safe palette', () => {
		const fontColor = FullEditor.defaultConfig!.fontColor!;
		expect(fontColor.colorPicker).toBe(false);
		expect(fontColor.documentColors).toBe(0);
		expect(fontColor.colors).toHaveLength(9);
	});

	it('writes palette colours the way CKEditor reads them back', () => {
		// The font colour upcast removes all whitespace from the style value; a palette entry
		// with spaces would never be marked as the current colour after reopening the text.
		const colors = FullEditor.defaultConfig!.fontColor!.colors as { color: string }[];
		for (const { color } of colors) {
			expect(color).toBe(color.replace(/\s/g, ''));
		}
	});
});
