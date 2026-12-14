import { createTestEditor, testDataProcessor } from './_utils/utils';
import MarkdownDataProcessor, { fixBareTaskBoxes } from '../../src/commonmark/commonmarkdataprocessor';
import { _stringifyView as stringify } from '@ckeditor/ckeditor5-engine';

const boxes = (html: string) => (html.match(/<input[^>]*task-list-item-checkbox/g) || []).length;

describe('Task lists with multi-line items', () => {
	const cases: [string, string, string][] = [
		// name, markdown in, what it is saved as
		['text on both lines (soft break)', '*   [ ] first line\n    second line', '*   [ ] first line  \n    second line'],
		['text on both lines (hard break)', '*   [ ] first line<br>second line', '*   [ ] first line  \n    second line'],
		['empty first line, text on the second', '*   [ ] <br>second line', '*   [ ] &nbsp;  \n    second line'],
		['box alone, then paragraphs', '*   [ ] first para\n\n    second para', '*   [ ] &nbsp;\n    \n    first para\n    \n    second para'],
		['checked, multi-line', '*   [x] first line\n    second line', '*   [x] first line  \n    second line'],
	];
	for (const [name, md, saved] of cases) {
		it(name, () => {
			const dp = new MarkdownDataProcessor(createTestEditor());
			const out = dp.toData(dp.toView(md));
			const trim = (t: string) => t.replace(/ +$/gm, '');
			expect(trim(out)).toEqual(trim(saved));
			const again = dp.toView(out);
			expect(boxes(stringify(again))).toEqual(1);
			expect(dp.toData(again)).toEqual(out);
		});
	}
});

describe('fixBareTaskBoxes', () => {
	it('adds &nbsp; to boxes alone on their line, keeps hard breaks', () => {
		expect(fixBareTaskBoxes('* [ ]\n- [x]  \n  1. [ ]\n* [ ] text')).toEqual('* [ ] &nbsp;\n- [x] &nbsp;  \n  1. [ ] &nbsp;\n* [ ] text');
	});
	it('leaves fenced code alone', () => {
		const md = '```\n* [ ]\n```\n~~~md\n- [x]\n~~~\n* [ ]';
		expect(fixBareTaskBoxes(md)).toEqual('```\n* [ ]\n```\n~~~md\n- [x]\n~~~\n* [ ] &nbsp;');
	});
	it('leaves "[ ]" outside list items alone', () => {
		expect(fixBareTaskBoxes('[ ]\ntext [ ]')).toEqual('[ ]\ntext [ ]');
	});
	it('leaves fences inside list items and longer fences alone', () => {
		const inList = '- ```\n  * [ ]\n  ```\n- [ ]';
		expect(fixBareTaskBoxes(inList)).toEqual('- ```\n  * [ ]\n  ```\n- [ ] &nbsp;');
		const longer = '````\n```\n* [ ]\n````';
		expect(fixBareTaskBoxes(longer)).toEqual(longer);
	});
	it('leaves indented code alone', () => {
		expect(fixBareTaskBoxes('text\n\n    * [ ]')).toEqual('text\n\n    * [ ]');
	});
	it('handles task items in blockquotes', () => {
		expect(fixBareTaskBoxes('> * [ ]\n> * [x] text')).toEqual('> * [ ] &nbsp;\n> * [x] text');
	});
	it('handles CRLF line endings and keeps them', () => {
		expect(fixBareTaskBoxes('* [ ]\r\n* [x]\r\n')).toEqual('* [ ] &nbsp;\r\n* [x] &nbsp;\r\n');
	});
	it('handles a box whose text starts on the next line', () => {
		expect(fixBareTaskBoxes('* [ ]\n  text')).toEqual('* [ ] &nbsp;\n  text');
	});
});

describe('Task lists with empty items', () => {
	const box = (checked: boolean) =>
		`<input ${checked ? 'checked="" ' : ''}class="task-list-item-checkbox" disabled="" type="checkbox"></input>`;

	it('keeps an empty unchecked item a task item (round trip)', () => {
		testDataProcessor(
			'*   [ ] &nbsp;\n*   [x] done',
			`<ul class="contains-task-list"><li class="task-list-item">${box(false)}<label></label></li>` +
			`<li class="task-list-item">${box(true)}<label>done</label></li></ul>`,
		);
	});

	it('keeps an empty checked item a task item', () => {
		testDataProcessor(
			'*   [x] &nbsp;',
			`<ul class="contains-task-list"><li class="task-list-item">${box(true)}<label></label></li></ul>`,
		);
	});

	it('keeps an empty item with a nested list a task item', () => {
		testDataProcessor(
			'*   [ ] &nbsp;\n    *   [ ] child',
			`<ul class="contains-task-list"><li class="task-list-item">${box(false)}<label></label>` +
			`<ul class="contains-task-list"><li class="task-list-item">${box(false)}<label>child</label></li></ul></li></ul>`,
		);
	});

	it('leaves items with text unchanged', () => {
		testDataProcessor(
			'*   [ ] Item 1\n*   [x] Item 2',
			`<ul class="contains-task-list"><li class="task-list-item">${box(false)}<label>Item 1</label></li>` +
			`<li class="task-list-item">${box(true)}<label>Item 2</label></li></ul>`,
		);
	});
});

describe('Task lists with bare boxes saved by older versions', () => {
	const box = (checked: boolean) =>
		`<input ${checked ? 'checked="" ' : ''}class="task-list-item-checkbox" disabled="" type="checkbox"></input>`;

	it('reads a bare "* [ ]" as an empty task item', () => {
		testDataProcessor(
			'*   [ ]\n*   [x]\n*   [ ] text',
			`<ul class="contains-task-list"><li class="task-list-item">${box(false)}<label></label></li>` +
			`<li class="task-list-item">${box(true)}<label></label></li>` +
			`<li class="task-list-item">${box(false)}<label>text</label></li></ul>`,
			'*   [ ] &nbsp;\n*   [x] &nbsp;\n*   [ ] text',
		);
	});

	it('reads a bare box in a blockquote as an empty task item (round trip)', () => {
		testDataProcessor(
			'> *   [ ]\n> *   [x] done',
			`<blockquote><ul class="contains-task-list"><li class="task-list-item">${box(false)}<label></label></li>` +
			`<li class="task-list-item">${box(true)}<label>done</label></li></ul></blockquote>`,
			'> *   [ ] &nbsp;\n> *   [x] done',
		);
	});

	it('does not touch "[ ]" outside list items', () => {
		testDataProcessor('[ ]', '<p>[ ]</p>', '\\[ \\]');
	});
});
