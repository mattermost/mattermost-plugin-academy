// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {fetchAllProgress} from 'client/progress';
import type {ProgressRecord} from 'client/progress';
import {useAcademyAccess} from 'hooks/use_academy_access';
import {useAvailableGuides} from 'hooks/use_available_guides';
import {navigateToAcademy, navigateToGuide} from 'navigation';
import React, {useEffect, useMemo, useState} from 'react';

import AudienceFilter, {filterByAudience} from 'components/academy/audience_filter';
import type {AudienceFilterValue} from 'components/academy/audience_filter';
import GuideCard, {guideCardCta} from 'components/academy/guide_card';
import HeaderProgress from 'components/academy/header_progress';
import AcademyAccessDenied from 'components/academy_access_denied';
import {LOADING_TEXTURE_URL} from 'components/icons';

import './app.scss';
import './academy_rhs.scss';

function completedCount(rec: ProgressRecord | undefined, moduleCount: number) {
    if (!rec) {
        return 0;
    }
    return Math.min(rec.completedModuleIds?.length || 0, moduleCount);
}

export default function AcademyRHS() {
    const access = useAcademyAccess();
    const {guides: availableGuides, canSeeAdminGuides} = useAvailableGuides();
    const [progress, setProgress] = useState<Record<string, ProgressRecord>>({});
    const [filter, setFilter] = useState<AudienceFilterValue>('all');
    const hasAdminGuides = useMemo(
        () => availableGuides.some((g) => g.audiences.includes('admin')),
        [availableGuides],
    );
    const showAudienceFilters = canSeeAdminGuides && hasAdminGuides;
    const guides = useMemo(
        () => (showAudienceFilters ? filterByAudience(availableGuides, filter) : availableGuides),
        [showAudienceFilters, filter, availableGuides],
    );

    useEffect(() => {
        if (access !== 'allowed') {
            return undefined;
        }

        let cancelled = false;
        fetchAllProgress().
            then((guides) => {
                if (!cancelled) {
                    setProgress(guides);
                }
            }).
            catch(() => {
                if (!cancelled) {
                    setProgress({});
                }
            });
        return () => {
            cancelled = true;
        };
    }, [access]);

    if (access === 'denied') {
        return <AcademyAccessDenied/>;
    }

    if (access === 'loading') {
        return <div className='academy-rhs'/>;
    }

    const completedGuides = availableGuides.filter((g) => progress[g.id]?.everCompleted).length;

    return (
        <div
            className='academy-rhs'
            style={{['--academy-loading-texture' as string]: `url(${LOADING_TEXTURE_URL})`}}
        >
            <header className='academy-header academy-header--compact'>
                <div
                    className='academy-header__texture'
                    aria-hidden={true}
                />
                <div className='academy-header__content'>
                    <h1 className='academy-header__title'>{'Mattermost Academy'}</h1>
                    <p className='academy-header__subtitle'>
                        {'Earn a badge for completing quick start guides that help you get more done in Mattermost.'}
                    </p>
                    <HeaderProgress
                        done={completedGuides}
                        total={availableGuides.length}
                        label={`${completedGuides} / ${availableGuides.length} Guides Complete`}
                    />
                </div>
            </header>

            <div className='academy-rhs__body'>
                {/* The same audience filter as the catalog, for the same people. */}
                {showAudienceFilters && (
                    <div className='academy-rhs__filters'>
                        <AudienceFilter
                            value={filter}
                            onChange={setFilter}
                        />
                    </div>
                )}
                {guides.length === 0 ? <p className='academy-catalog__empty'>{'No guides match this filter.'}</p> : null}
                <div className='academy-rhs__list'>
                    {guides.map((guide) => {
                        const done = completedCount(progress[guide.id], guide.modules.length);
                        return (
                            <GuideCard
                                key={guide.id}
                                guide={guide}
                                done={done}
                                everCompleted={progress[guide.id]?.everCompleted}
                                cta={guideCardCta(done, progress[guide.id]?.everCompleted)}
                                compact={true}
                                onClick={() => navigateToGuide(guide.id)}
                            />
                        );
                    })}
                </div>
            </div>

            <div className='academy-rhs__footer'>
                <button
                    type='button'
                    className='academy-btn academy-btn--primary'
                    onClick={() => navigateToAcademy()}
                >
                    {'Browse all guides'}
                </button>
            </div>
        </div>
    );
}
