/**
 * @jest-environment jsdom
 */

// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {Chart} from 'chart.js';
import React from 'react';

import AdminCompletionsChart from './admin_completions_chart';

import {act, render, waitFor} from '../../tests/render';

jest.mock('chart.js', () => {
    const Chart = Object.assign(
        jest.fn().mockImplementation(() => ({
            destroy: jest.fn(),
        })),
        {register: jest.fn()},
    );
    return {
        Chart,
        CategoryScale: {},
        Filler: {},
        Legend: {},
        LinearScale: {},
        LineController: {},
        LineElement: {},
        PointElement: {},
        Tooltip: {},
    };
});

describe('AdminCompletionsChart', () => {
    const originalFetch = global.fetch;
    const originalCreateObjectURL = URL.createObjectURL;
    const originalRevokeObjectURL = URL.revokeObjectURL;

    beforeEach(() => {
        global.fetch = jest.fn().mockImplementation((url: string) => {
            const href = String(url);
            if (href.includes('completions-over-time')) {
                return Promise.resolve({
                    ok: true,
                    json: async () => ({
                        bucket: 'day',
                        to: 1,
                        points: [{start: 1, count: 2}],
                        guides: [],
                    }),
                });
            }
            if (href.includes('completions.csv')) {
                return Promise.resolve({
                    ok: true,
                    blob: async () => new Blob(['csv']),
                    headers: {get: () => 'attachment; filename="academy-completions.csv"'},
                });
            }
            return Promise.reject(new Error(`unexpected fetch ${href}`));
        });
        URL.createObjectURL = jest.fn(() => 'blob:mock');
        URL.revokeObjectURL = jest.fn();
        HTMLAnchorElement.prototype.click = jest.fn();
    });

    afterEach(() => {
        global.fetch = originalFetch;
        URL.createObjectURL = originalCreateObjectURL;
        URL.revokeObjectURL = originalRevokeObjectURL;
    });

    it('loads the completions chart and exports CSV from the admin stats URLs', async () => {
        const view = await render(<AdminCompletionsChart/>);

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalled();
        });

        const chartURL = String((global.fetch as jest.Mock).mock.calls[0][0]);
        expect(chartURL).toContain('/plugins/com.mattermost.academy/api/v1/admin/stats/completions-over-time?');
        expect(chartURL).toContain('bucket=day');
        expect(chartURL).toMatch(/from=\d+/);
        expect(chartURL).toMatch(/to=\d+/);
        expect(chartURL).not.toContain('guides=');

        const exportButton = view.container.querySelector('.AcademyAdminCompletions__export') as HTMLButtonElement;
        expect(exportButton).not.toBeNull();

        await act(async () => {
            exportButton.click();
        });

        await waitFor(() => {
            expect((global.fetch as jest.Mock).mock.calls.length).toBeGreaterThan(1);
        });

        const exportCall = (global.fetch as jest.Mock).mock.calls.find(([url]: [string]) => (
            String(url).includes('completions.csv')
        ));
        expect(exportCall).toBeDefined();
        const exportURL = String(exportCall[0]);
        expect(exportURL).toContain('/plugins/com.mattermost.academy/api/v1/admin/stats/completions.csv?');
        expect(exportURL).toMatch(/from=\d+/);
        expect(exportURL).toMatch(/to=\d+/);

        await view.unmount();
    });

    it('redraws the chart when the theme variables change', async () => {
        (Chart as unknown as jest.Mock).mockClear();
        const view = await render(<AdminCompletionsChart/>);

        await waitFor(() => {
            expect(Chart).toHaveBeenCalledTimes(2);
        });
        const calls = (Chart as unknown as jest.Mock).mock.calls.length;

        await act(async () => {
            document.documentElement.style.setProperty('--center-channel-color-rgb', '227, 228, 232');
        });

        await waitFor(() => {
            expect((Chart as unknown as jest.Mock).mock.calls.length).toBe(calls + 1);
        });
        const options = (Chart as unknown as jest.Mock).mock.calls[calls][1].options;
        expect(options.scales.y.ticks.color).toBe('rgba(227, 228, 232, 0.8)');

        document.documentElement.style.removeProperty('--center-channel-color-rgb');
        await view.unmount();
    });
});
