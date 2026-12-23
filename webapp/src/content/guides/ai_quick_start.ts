// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {PLUGIN_IDS} from 'content/plugins';
import type {Guide} from 'content/types';

const aiQuickStart: Guide = {
    id: 'ai-quick-start',
    requiresPlugins: [PLUGIN_IDS.agents],
    title: 'AI Acceleration with Agents',
    heroTitle: 'AI Acceleration with Agents',
    subtitle: 'Chat, summaries, calls, search, rewrites, and custom agents to accelerate work with full operational context.',
    description: 'Chat, summaries, calls, search, rewrites, and custom agents to accelerate work with full operational context.',
    icon: 'creation-outline',
    audiences: ['end-user'],
    doneTitle: 'You\'re AI-ready in Mattermost',
    doneSummary: 'You\'ve covered chat, summaries, calls, search, rewrite, and custom agents. Learn more about Agents in our user guide:',
    doneLinks: [
        {label: 'Agents user guide', href: 'https://docs.mattermost.com/end-user-guide/agents.html'},
    ],
    modules: [
        {
            id: 'ai-chat',
            navTitle: 'AI Chat',
            icon: 'robot-happy',
            minutes: 2,
            title: 'Start a conversation with an Agent',
            summary: 'The Agents right-hand pane is your AI workspace — it\'s one click away and private to you.',
            steps: [
                {
                    title: 'Open the Agents pane',
                    description: 'In the apps sidebar on the right of the screen, select the <strong>Agents</strong> icon.',
                    media: {
                        type: 'image',
                        file: 'ai-agents-pane.webp',
                        alt: 'The Agents pane open beside a channel, showing its question box',
                    },
                },
                {
                    title: 'Ask Agents anything',
                    description: 'Start with a suggested prompt or type your own question. Use the dropdown to select the Agent you want to chat with. We\'ll cover how to create Custom Agents later in this guide.',
                    media: {
                        type: 'image',
                        file: 'ai-agents-reply.webp',
                        alt: 'A question asked in the Agents pane and the answer the agent returned',
                    },
                },
                {
                    title: 'Share conversations with the team by @mentioning an agent',
                    description: 'In any channel or thread, @mention an agent (for example <strong>@copilot</strong>) in your message. It replies in-thread so your team can continue the conversation.',
                },
            ],
        },
        {
            id: 'summarize-threads',
            navTitle: 'Summarize Threads',
            icon: 'ai-summarize',
            minutes: 2,
            title: 'Summarize long threads in seconds',
            summary: 'Use AI Actions to generate a private thread summary in the Agents pane — plus surface action items or open questions from the same menu.',
            steps: [
                {
                    title: 'Open the message actions toolbar',
                    description: 'Hover over a message to see the actions toolbar, and select the <strong>AI Actions</strong> option.',
                    media: {
                        type: 'image',
                        file: 'ai-post-actions.webp',
                        alt: 'The actions toolbar on a hovered message, with the AI Actions button highlighted',
                    },
                },
                {
                    title: 'Select Summarize Thread',
                    description: 'The summary opens in your <strong>Agents pane</strong> and is only visible to you. The AI actions menu also offers options to <strong>find action items</strong> or <strong>find open questions</strong> about the thread.',
                    media: {
                        type: 'image',
                        file: 'ai-thread-menu.webp',
                        alt: 'The AI Actions menu on a message, offering Summarize Thread, Find action items, and Find open questions',
                    },
                },
                {
                    title: 'Ask follow-up questions in the Agents pane',
                    description: 'Refine or query your summary by responding to the agent in the pane. Your conversation here is private to you.',
                    media: {
                        type: 'image',
                        file: 'ai-thread-summary.webp',
                        alt: 'A thread summary in the Agents pane, with a follow-up question typed into the box below it',
                    },
                },
            ],
        },
        {
            id: 'summarize-channels',
            navTitle: 'Summarize Channels',
            icon: 'message-text-outline',
            minutes: 1,
            title: 'Summarize channels or unread messages',
            summary: 'Use AI Actions to summarize unread messages or entire channels based on your selected timeline.',
            steps: [
                {
                    title: 'Select the AI Actions button in the channel header',
                    description: 'Type a custom query about the channel, or select a date range to summarize.',
                    media: {
                        type: 'image',
                        file: 'ai-channel-menu.webp',
                        alt: 'The Ask Agents menu from the channel header, with a question box and options to summarize unreads or the last 7 or 14 days',
                    },
                },
                {
                    title: 'Scroll to the New Messages line',
                    description: 'In a channel with unreads, find the <strong>New Messages</strong> divider. Select the <strong>Ask AI</strong> option to <strong>summarize new messages</strong>, <strong>find action items</strong>, or <strong>find open questions</strong>.',
                    media: {
                        type: 'image',
                        file: 'ai-new-messages.webp',
                        alt: 'The New Messages divider in a channel with unread messages, with its Ask AI menu open',
                    },
                },
                {
                    title: 'Ask follow-up questions in the Agents pane',
                    description: 'Refine or query your summary by responding to the agent in the pane. Your conversation here is private to you.',
                    media: {
                        type: 'image',
                        file: 'ai-thread-summary.webp',
                        alt: 'A thread summary in the Agents pane, with a follow-up question typed into the box below it',
                    },
                },
            ],
        },
        {
            id: 'summarize-calls',
            requiresPlugins: [PLUGIN_IDS.calls],
            navTitle: 'Summarize Calls',
            icon: 'video-outline',
            minutes: 2,
            title: 'Turn Call recordings into concise meeting summaries',
            summary: 'Agents read your call transcriptions and generate concise summaries with next actions and owners, shared directly in the call thread.',
            steps: [
                {
                    title: 'Record during a Mattermost Call',
                    description: 'Start a call and begin recording.',
                },
                {
                    title: 'When the transcription is ready, create the summary',
                    description: 'Select <strong>Create meeting summary</strong> directly above the call transcription.',
                },
                {
                    title: 'Refine and then post the summary',
                    description: 'Refine your summary by typing in the Agents pane. When ready, select <strong>Post summary</strong> to share the refined summary with all users in the original call thread.',
                    callout: {type: 'info', text: 'Recording and transcription must be enabled by your System Admin to use this feature.'},
                },
            ],
        },
        {
            id: 'ai-search',
            navTitle: 'AI Search',
            icon: 'search-list',
            minutes: 1,
            title: 'Use natural language to search',
            summary: 'Instead of using keywords and search filters, ask in natural language. Semantic search finds relevant discussions and generates the answers you\'re looking for.',
            steps: [
                {
                    title: 'Open the Search pane',
                    description: 'Open the <strong>Search</strong> pane and select the <strong>Agents</strong> option to use semantic search.',
                    media: {
                        type: 'image',
                        file: 'ai-search-agents.webp',
                        alt: 'The Search box with the Agents option selected beside Messages and Files, showing the agent selector below',
                    },
                },
                {
                    title: 'Type in natural language',
                    description: 'Type your search query in natural language and skip the search filters.',
                    media: {
                        type: 'image',
                        file: 'ai-search-query.webp',
                        alt: 'The Search box with Agents selected and a natural-language question typed in: "How did we handle the credential compromise?"',
                    },
                },
            ],
        },
        {
            id: 'rewrite-with-ai',
            navTitle: 'Rewrite with AI',
            icon: 'draw',
            minutes: 1,
            title: 'Rewrite your message drafts before you post',
            summary: 'From the compose box, open AI Actions → Rewrite, choose a transform, then Regenerate, Discard, or Send. Rewritten messages are marked AI-generated.',
            steps: [
                {
                    title: 'Start with your message draft',
                    description: 'Type your draft, then select <strong>AI Actions</strong> > <strong>Rewrite</strong> in the composer. Choose a built-in preset, or type a custom instruction for your rewrite.',
                    media: {
                        type: 'image',
                        file: 'ai-rewrite-menu.webp',
                        alt: 'The Rewrite submenu open from the composer, listing Shorten, Elaborate, Improve writing, Fix spelling and grammar, Simplify and Summarize above a box for a custom instruction',
                    },
                },
                {
                    title: 'Review, iterate and send',
                    description: 'Review your rewritten message, iterate on it with another rewrite or discard it altogether to revert to your original message.',
                },
            ],
        },
        {
            id: 'custom-agents',
            navTitle: 'Custom Agents',
            icon: 'tune',
            minutes: 1,
            title: 'Use custom agents for specific tasks',
            summary: 'Custom Agents let you define unique instructions so you can give them additional context and tune their responses for specific tasks.',
            steps: [
                {
                    title: 'Open the Agents homepage',
                    description: 'Select <strong>Agents</strong> from the main menu. Use the tabs to view <strong>All Agents</strong> your team has access to, or <strong>Your Agents</strong> for a filtered list of just personally created agents.',
                    media: {
                        type: 'image',
                        file: 'ai-agents-page.webp',
                        alt: 'The Agents page, with All agents and Your agents tabs above the list of agents',
                    },
                },
                {
                    title: 'Create a new agent',
                    description: 'Select <strong>Create agent</strong>, then define the username, avatar and AI service. Add your <strong>custom instructions</strong> to give the agent additional context or tune how it behaves.',
                    media: {
                        type: 'image',
                        file: 'ai-create-agent.webp',
                        alt: 'The new agent form filled in with a display name, username, avatar, and AI service',
                    },
                },
            ],
        },
    ],
};

export default aiQuickStart;
