// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {PLUGIN_IDS} from 'content/plugins';
import type {Guide} from 'content/types';

const boards: Guide = {
    id: 'boards',
    requiresPlugins: [PLUGIN_IDS.boards],
    title: 'Project Tracking with Boards',
    heroTitle: 'Project Tracking with Boards',
    subtitle: 'Views, templates, cards, properties, and channel linking so you can organize tasks next to the conversation.',
    description: 'Views, templates, cards, properties, and channel linking so you can organize tasks next to the conversation.',
    icon: 'product-boards',
    audiences: ['end-user'],
    doneTitle: 'You\'re ready to run a project in Boards',
    doneSummary: 'You\'ve covered boards and views, creating boards from templates, cards and properties, and sharing. Learn more about Boards in our user guide:',
    doneLinks: [
        {label: 'Project and task management', href: 'https://docs.mattermost.com/end-user-guide/project-task-management.html'},
        {label: 'Work with cards', href: 'https://docs.mattermost.com/end-user-guide/project-management/work-with-cards.html'},
    ],
    modules: [
        {
            id: 'boards-and-views',
            navTitle: 'Boards and Views',
            icon: 'table-large',
            minutes: 3,
            title: 'Organize work across boards and views',
            summary: 'A board tracks a project as cards. Views let your team look at those same cards as a Kanban board, table, gallery, or calendar — each with its own grouping, filters, and sort.',
            steps: [
                {
                    title: 'What a board does',
                    description: 'Each board holds cards for one project or workflow, grouped into columns you can drag cards between. Open Boards from the <strong>product menu</strong> in the top-left corner, or open a channel\'s linked boards from the <strong>Boards</strong> icon in the right-hand apps bar.',
                    media: {
                        type: 'image',
                        file: 'boards-kanban.webp',
                        alt: 'A board in the Kanban layout, with cards grouped into Backlog, In progress, and In review columns',
                    },
                },
                {
                    title: 'Switch views over the same cards',
                    description: 'Select the menu next to the current view name and choose <strong>+ Add view</strong> to save another layout over the same cards. <strong>Board</strong> groups cards into draggable columns, <strong>Table</strong> gives you an editable row per card, <strong>Gallery</strong> highlights each card\'s first image, and <strong>Calendar</strong> places cards on their due dates.',
                    media: [
                        {
                            type: 'image',
                            file: 'boards-view-menu.webp',
                            alt: 'The view menu in the board header, with Add view open on Board, Table, Gallery and Calendar',
                            caption: 'Add a view',
                        },
                        {
                            type: 'image',
                            file: 'boards-view-table.webp',
                            alt: 'The Table layout: a row per card, a column per property',
                            caption: 'Table',
                        },
                        {
                            type: 'image',
                            file: 'boards-view-gallery.webp',
                            alt: 'The Gallery layout: each card shown by the first image attached to it',
                            caption: 'Gallery',
                        },
                        {
                            type: 'image',
                            file: 'boards-view-calendar.webp',
                            alt: 'The Calendar layout: cards placed on their due dates',
                            caption: 'Calendar',
                        },
                    ],
                },
                {
                    title: 'Group, filter, and sort each view',
                    description: 'Use <strong>Group by</strong> (on any Select or Person property), <strong>Filter</strong>, and <strong>Sort</strong> in the board header to tailor a view without changing the underlying cards. Use <strong>Search cards</strong> in the top-right to find a card by title.',
                },
                {
                    title: 'Find boards across your team',
                    description: 'Use the left-hand sidebar to browse boards by category, or select <strong>Find Boards</strong> at the top of the sidebar to jump straight to a board by name.',
                    media: {
                        type: 'image',
                        file: 'boards-find-boards.webp',
                        alt: 'The Find Boards dialog, matching board names as you type',
                    },
                },
            ],
        },
        {
            id: 'create-a-board',
            navTitle: 'Creating a Board',
            icon: 'folder-outline',
            minutes: 3,
            title: 'Create a board from a template or from scratch',
            summary: 'Templates give you properties, saved views, and example cards out of the box. Start from the closest template, or build an empty board and save it as a template for your team.',
            steps: [
                {
                    title: 'Start from a template',
                    description: 'Select the plus icon at the top of the Boards sidebar, then select <strong>Create New Board</strong>. Preview standard templates like <strong>Project Tasks</strong>, <strong>Roadmap</strong>, <strong>Sprint Planner</strong>, <strong>Meeting Agenda</strong>, or <strong>Team Retrospective</strong>, then select <strong>Use this template</strong>. Everything is editable once created.',
                    media: {
                        type: 'image',
                        file: 'boards-template-picker.webp',
                        alt: 'The template picker, listing templates beside a preview of the one selected',
                    },
                },
                {
                    title: 'Or start from a blank board',
                    description: 'Select <strong>Create empty board</strong> from the template picker when you want to define your own properties and views from scratch. Select the title to rename the board, and hover above it to add a short description.',
                },
                {
                    title: 'Organize boards into sidebar categories',
                    description: 'Use the menu next to a sidebar category to create, rename, or delete categories, then choose <strong>Move To…</strong> on a board (or drag it) to file it where you want.',
                    media: {
                        type: 'image',
                        file: 'boards-sidebar.webp',
                        alt: 'The Boards sidebar, with five boards filed into Planning and Platform categories',
                    },
                    callout: {type: 'tip', text: 'Sidebar categories are personal to you — rearranging them doesn\'t change what anyone else sees.'},
                },
                {
                    title: 'Turn a board into a reusable template',
                    description: 'Once a board is set up the way your team works, hover over its name in the sidebar, open the options menu, and select <strong>New template from board</strong>. Your custom template appears in the template picker alongside the standard ones.',
                    media: {
                        type: 'image',
                        file: 'boards-template-from-board.webp',
                        alt: 'A board\'s options menu in the sidebar, with the pointer on New template from board',
                    },
                    callout: {type: 'tip', text: 'Custom templates are private to you by default. Open the template editor and select <strong>Share</strong> to give the team Viewer access so everyone can use it.'},
                },
            ],
        },
        {
            id: 'cards-and-properties',
            navTitle: 'Cards and Properties',
            icon: 'text-box-outline',
            minutes: 4,
            title: 'Track individual work items on cards',
            summary: 'A card holds properties, a block-based description, and comments. Properties belong to the whole board, so every card shares the same structure.',
            steps: [
                {
                    title: 'Add a card and build its description',
                    description: 'Select <strong>New</strong> at the top of the board, give the card a title, and select <strong>Add a description</strong>. Hover over the description area and select <strong>Add content</strong> to insert <strong>Text</strong> (with Markdown), <strong>Image</strong>, <strong>Divider</strong>, or <strong>Checkbox</strong> blocks. Everything saves as you type.',
                    media: {
                        type: 'image',
                        file: 'boards-card-detail.webp',
                        alt: 'A card\'s description built from blocks: text, a divider, a heading, and checkboxes',
                    },
                },
                {
                    title: 'Add board-wide properties',
                    description: 'Open a card, select <strong>Add a property</strong>, and pick a type: <strong>Select</strong>, <strong>Multi-select</strong>, <strong>Person</strong>, <strong>Date</strong>, <strong>Text</strong>, <strong>Number</strong>, <strong>URL</strong>, <strong>Checkbox</strong>, and more. Select and Person properties are what views group by, so this is where status, priority, and owners live.',
                    media: {
                        type: 'image',
                        file: 'boards-card-properties.webp',
                        alt: 'A card\'s properties: select, person, date, number, multi-select, URL and checkbox values',
                    },
                    callout: {type: 'tip', text: 'Properties belong to the board, not one card. Renaming, retyping, or deleting a property updates every card on the board.'},
                },
                {
                    title: 'Choose which properties appear on the board',
                    description: 'Select <strong>Properties</strong> in the board header to toggle which properties show on card previews, including <strong>Comments and Description</strong> badges for checklist progress and comment counts.',
                },
                {
                    title: 'Comment, @mention, and follow',
                    description: 'Add comments directly on a card and <strong>@mention</strong> teammates to notify them via the Boards bot with a direct link. You automatically follow cards you create — select <strong>Follow</strong> on any other card to get updates on it too.',
                },
            ],
        },
        {
            id: 'sharing-and-linking',
            navTitle: 'Sharing and Linking',
            icon: 'account-multiple-outline',
            minutes: 3,
            title: 'Share a board and connect it to a channel',
            summary: 'Control access per board with four roles, link a board to a channel so it sits beside the conversation, and share or export when you need it elsewhere.',
            steps: [
                {
                    title: 'Set team access and individual roles',
                    description: 'Select <strong>Share</strong> in the top-right corner of the board. Set the default role for <strong>Everyone at</strong> your team, or search for individuals to grant <strong>Admin</strong>, <strong>Editor</strong>, <strong>Commenter</strong>, or <strong>Viewer</strong> access.',
                    media: {
                        type: 'image',
                        file: 'boards-share-dialog.webp',
                        alt: 'The Share dialog for a board, with team access and role options',
                    },
                    callout: {type: 'tip', text: 'New boards start with team access set to <strong>None</strong>, so nobody else can see a board until you share it.'},
                },
                {
                    title: 'Link the board to a channel',
                    description: 'In the Share dialog, search for a channel and add it. Everyone in that channel gets <strong>Editor</strong> access, and the board appears in the channel\'s Boards pane. To disconnect it, open the role dropdown next to the channel name and select <strong>Unlink</strong>.',
                    callout: {type: 'tip', text: 'A channel can have several linked boards, but each board can be linked to only one channel at a time.'},
                },
                {
                    title: 'Share a link to a board or a card',
                    description: 'Select <strong>Share</strong> > <strong>Copy link</strong> for the board, or open a card\'s options menu and select <strong>Copy link</strong>. Pasting a card link into a channel renders an inline preview of the card.',
                    media: {
                        type: 'image',
                        file: 'boards-card-link.webp',
                        alt: 'A card link posted in a channel, with Boards\' preview of the card beneath it',
                    },
                },
                {
                    title: 'Export or import a board',
                    description: 'Open the options menu next to <strong>New</strong> at the top of the board to <strong>Export to CSV</strong> (cards and properties) or <strong>Export board archive</strong> (a full backup including descriptions, comments, and images). Import an archive from the gear menu next to your profile picture.',
                },
            ],
        },
    ],
};

export default boards;
