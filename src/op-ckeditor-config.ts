import type { Editor, EditorConfig } from "@ckeditor/ckeditor5-core";
import type { MentionFeed } from "@ckeditor/ckeditor5-mention";
import {userMentions} from "./mentions/user-mentions";
import {workPackageMentions} from "./mentions/work-package-mentions";
import {customItemRenderer, emojiItemRenderer} from './mentions/mentions-item-renderer';
import {emojiMentions} from "./mentions/emoji-mentions";
import {saveInLocalStorage} from "./plugins/op-content-revisions/storage";

// CKEditor allows feed items to be plain strings. Our feeds only yield objects,
// which is what the item renderers take.
type ItemRenderer = MentionFeed["itemRenderer"];

export const defaultConfig: EditorConfig = {
	autosave: {
		waitingTime: 5000,
		save(editor: Editor) {
			return saveInLocalStorage(editor);
		},
	},
	heading: {
		options: [
			{model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph'},
			{model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1'},
			{model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2'},
			{model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3'},
			{model: 'heading4', view: 'h4', title: 'Heading 4', class: 'ck-heading_heading4'},
			{model: 'heading5', view: 'h5', title: 'Heading 5', class: 'ck-heading_heading5'}
		]
	},
	toolbar: {
		// Will be defined by each build
	},
	fontColor: {
		// Mid-tone colours keep about 4.3:1 contrast on both the light and the dark theme
		// background, so coloured text stays readable when the theme changes. No free
		// colour picker: any other value would be unreadable in one of the two themes.
		// Written without spaces: CKEditor strips whitespace from a colour when it loads content,
		// so only this form lets a saved colour match its palette entry again.
		colors: [
			{color: 'rgb(226,54,54)', label: 'Red'},
			{color: 'rgb(184,99,15)', label: 'Orange'},
			{color: 'rgb(142,121,16)', label: 'Olive'},
			{color: 'rgb(40,138,40)', label: 'Green'},
			{color: 'rgb(34,135,126)', label: 'Teal'},
			{color: 'rgb(45,120,225)', label: 'Blue'},
			{color: 'rgb(161,88,213)', label: 'Purple'},
			{color: 'rgb(219,51,135)', label: 'Pink'},
			{color: 'rgb(120,120,120)', label: 'Gray'},
		],
		columns: 5,
		colorPicker: false,
		documentColors: 0,
	},
	OPMacroEmbeddedTable: {
		toolbar: [
			'opEditEmbeddedTableQuery',
		]
	},
	OPMacroWpButton: {
		toolbar: [
			'opEditWpMacroButton',
		]
	},
	OPWikiIncludePage: {
		toolbar: [
			'opEditWikiIncludeMacroButton',
		]
	},
	OPCodeBlock: {
		toolbar: [
			'opEditCodeBlock',
		]
	},
	OPChildPages: {
		toolbar: [
			'opEditChildPagesMacroButton',
		]
	},
	image: {
		insert: {
			// Default to inline image type by default
			type: 'inline',
		},
		resizeUnit: 'px',
		resizeOptions: [
			{
				name: 'imageResize:original',
				value: null,
				icon: 'original'
			},
			{
				name: 'imageResize:50',
				value: '50',
				icon: 'medium'
			},
			{
				name: 'imageResize:75',
				value: '75',
				icon: 'large'
			}
		],
		toolbar: [
			'toggleImageCaption',
			'imageTextAlternative',
			'|',
			'imageStyle:inline',
			'imageStyle:block',
			'|',
			'imageResize:original'
		]
	},
	table: {
		contentToolbar: [
			'tableColumn', 'tableRow', 'mergeTableCells',
			'tableProperties', 'tableCellProperties'
		]
	},

	mention: {
		feeds: [
			{
				marker: '@',
				feed: userMentions,
				itemRenderer: customItemRenderer as ItemRenderer,
				minimumCharacters: 0
			},
			{
				marker: '###',
				feed: workPackageMentions('###'),
				itemRenderer: customItemRenderer as ItemRenderer,
				minimumCharacters: 1
			},
			{
				marker: '##',
				feed: workPackageMentions('##'),
				itemRenderer: customItemRenderer as ItemRenderer,
				minimumCharacters: 1
			},
			{
				marker: '#',
				feed: workPackageMentions('#'),
				itemRenderer: customItemRenderer as ItemRenderer,
				minimumCharacters: 1
			},
			{
				marker: ':',
				feed: emojiMentions,
				itemRenderer: emojiItemRenderer as ItemRenderer,
				minimumCharacters: 1
			}
		]
	},

	language: 'en',
	licenseKey: 'GPL'
};
