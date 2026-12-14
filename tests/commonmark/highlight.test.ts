import {testDataProcessor} from './_utils/utils';

describe('Highlight', () => {
	it('keeps marker highlights as inline HTML', () => {
		testDataProcessor(
			'before <mark class="marker-yellow">yellow</mark> and <mark class="pen-red">red pen</mark> after',
			'<p>before <mark class="marker-yellow">yellow</mark> and <mark class="pen-red">red pen</mark> after</p>',
		);
	});

	it('keeps formatting inside a highlight', () => {
		testDataProcessor(
			'<mark class="marker-green">plain <strong>bold</strong></mark>',
			'<p><mark class="marker-green">plain <strong>bold</strong></mark></p>',
			'<mark class="marker-green">plain **bold**</mark>',
		);
	});

	it('keeps Markdown characters inside a highlight literal', () => {
		testDataProcessor(
			'<mark class="marker-yellow">\\*literal\\*</mark>',
			'<p><mark class="marker-yellow">*literal*</mark></p>',
		);
	});

	it('does not encode entities twice inside a highlight', () => {
		testDataProcessor(
			'<mark class="marker-pink">a &amp; b &lt;c&gt;</mark>',
			'<p><mark class="marker-pink">a & b <c></mark></p>',
		);
	});

	it('keeps Markdown formatting inside a highlight as Markdown', () => {
		testDataProcessor(
			'<mark class="marker-blue">plain **bold** _em_</mark>',
			'<p><mark class="marker-blue">plain <strong>bold</strong> <em>em</em></mark></p>',
			'<mark class="marker-blue">plain **bold** _em_</mark>',
		);
	});
});
