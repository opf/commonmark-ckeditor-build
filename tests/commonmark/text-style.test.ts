import {testDataProcessor} from './_utils/utils';

describe('Underline', () => {
	it('keeps underline as inline HTML', () => {
		testDataProcessor(
			'before <u>underlined</u> after',
			'<p>before <u>underlined</u> after</p>',
		);
	});

	it('keeps Markdown formatting inside an underline as Markdown', () => {
		testDataProcessor(
			'<u>plain **bold** _em_</u>',
			'<p><u>plain <strong>bold</strong> <em>em</em></u></p>',
		);
	});

	it('keeps Markdown characters inside an underline literal', () => {
		testDataProcessor(
			'<u>\\*literal\\*</u>',
			'<p><u>*literal*</u></p>',
		);
	});

	it('does not encode entities twice inside an underline', () => {
		testDataProcessor(
			'<u>a &amp; b &lt;c&gt;</u>',
			'<p><u>a & b <c></u></p>',
		);
	});
});

describe('Text colour', () => {
	it('keeps a text colour as inline HTML', () => {
		testDataProcessor(
			'before <span style="color:rgb(230, 76, 76)">red</span> after',
			'<p>before <span style="color:rgb(230, 76, 76)">red</span> after</p>',
		);
	});

	it('keeps Markdown formatting and literal characters inside a colour', () => {
		testDataProcessor(
			'<span style="color:rgb(51, 102, 204)">\\*literal\\* **bold** a &amp; b</span>',
			'<p><span style="color:rgb(51, 102, 204)">*literal* <strong>bold</strong> a & b</span></p>',
		);
	});

	it('keeps only the colour of a styled span', () => {
		testDataProcessor(
			'<span style="color:red;background:url(x)">red</span>',
			'<p><span style="background:url(x);color:red">red</span></p>',
			'<span style="color:red">red</span>',
		);
	});

	it('drops a span without colour, keeping its text', () => {
		testDataProcessor(
			'<span style="font-size:40px">big</span>',
			'<p><span style="font-size:40px">big</span></p>',
			'big',
		);
	});

	it('combines colour and underline', () => {
		testDataProcessor(
			'<span style="color:rgb(51, 102, 204)"><u>blue underlined</u></span>',
			'<p><span style="color:rgb(51, 102, 204)"><u>blue underlined</u></span></p>',
		);
	});
});
