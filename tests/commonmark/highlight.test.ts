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
		);
	});
});
