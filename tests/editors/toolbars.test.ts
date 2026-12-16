import { ConstrainedEditor, FullEditor } from '../../src/op-ckeditor';

function toolbarItems(editor: typeof FullEditor) {
	return (editor.defaultConfig!.toolbar as { items: string[] }).items;
}

describe('Editor toolbars', () => {
	it('offers headings in the full editor', () => {
		expect(toolbarItems(FullEditor).slice(0, 2)).toEqual(['heading', '|']);
	});

	it('offers headings in the constrained editor', () => {
		expect(toolbarItems(ConstrainedEditor).slice(0, 2)).toEqual(['heading', '|']);
	});
});
