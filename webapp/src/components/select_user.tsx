// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {
    getAutocompleteAllUsers,
    getProfilesByIds,
    getProfilePictureUrl,
    getTeamIconUrl,
    getTeamsByIds,
    searchTeams,
} from 'client/mm_client';
import React, {useCallback, useEffect, useState} from 'react';
import type {MultiValue, StylesConfig} from 'react-select';
import AsyncSelect from 'react-select/async';

import type {UserProfile} from '@mattermost/types/users';

import './select_user.scss';

type Option = {
    value: string;
    label: string;
};

type TeamOption = Option & {
    isTeam: true;
    displayName: string;
    icon?: string;
};

type UserOption = Option & {
    isTeam?: false;
    avatar: string;
};

type UserOrTeamOption = UserOption | TeamOption;

type Props = {
    userIDs: string[];
    teamIDs: string[];
    onChangeIDs: (userIds: string[], teamIds: string[]) => void;
    disabled?: boolean;
};

// Theme colours, with Denim fallbacks for consoles that do not set the variables.
const centerChannelBg = 'var(--center-channel-bg, #fff)';
const centerChannelColor = 'var(--center-channel-color, #3f4350)';
const centerChannelColorA = (alpha: number) => `rgba(var(--center-channel-color-rgb, 63, 67, 80), ${alpha})`;
const buttonBg = 'var(--button-bg, #1c58d9)';
const buttonBgA = (alpha: number) => `rgba(var(--button-bg-rgb, 28, 88, 217), ${alpha})`;
const buttonColor = 'var(--button-color, #fff)';

const indicatorStyles = (base: object) => ({
    ...base,
    color: centerChannelColorA(0.32),
    '&:hover': {
        color: centerChannelColorA(0.56),
    },
});

const selectStyles: StylesConfig<UserOrTeamOption, true> = {
    control: (base, state) => {
        let borderColor = centerChannelColorA(0.24);
        if (state.isFocused) {
            borderColor = buttonBg;
        } else if (state.isDisabled) {
            borderColor = centerChannelColorA(0.16);
        }

        return {
            ...base,
            backgroundColor: state.isDisabled ? centerChannelColorA(0.04) : centerChannelBg,
            borderColor,
            boxShadow: state.isFocused ? `0 0 0 1px ${buttonBg}` : base.boxShadow,
            '&:hover': {
                borderColor: state.isFocused ? buttonBg : centerChannelColorA(0.48),
            },
        };
    },
    input: (base) => ({
        ...base,
        color: centerChannelColor,
    }),
    placeholder: (base) => ({
        ...base,
        color: centerChannelColorA(0.64),
    }),
    singleValue: (base) => ({
        ...base,
        color: centerChannelColor,
    }),
    dropdownIndicator: indicatorStyles,
    clearIndicator: indicatorStyles,
    indicatorSeparator: (base) => ({
        ...base,
        backgroundColor: centerChannelColorA(0.16),
    }),
    loadingIndicator: (base) => ({
        ...base,
        color: centerChannelColorA(0.32),
    }),
    option: (base, state) => {
        let backgroundColor = 'transparent';
        if (state.isSelected) {
            backgroundColor = buttonBg;
        } else if (state.isFocused) {
            backgroundColor = buttonBgA(0.08);
        }

        return {
            ...base,
            backgroundColor,
            color: state.isSelected ? buttonColor : centerChannelColor,
            '&:active': {
                backgroundColor: state.isSelected ? buttonBg : buttonBgA(0.16),
            },
        };
    },
    noOptionsMessage: (base) => ({
        ...base,
        color: centerChannelColorA(0.56),
    }),
    loadingMessage: (base) => ({
        ...base,
        color: centerChannelColorA(0.56),
    }),
    multiValueLabel: (base) => ({
        ...base,
        color: centerChannelColor,
    }),
    multiValue: (base) => ({
        ...base,
        backgroundColor: centerChannelColorA(0.08),
        borderRadius: '16px',
    }),
    multiValueRemove: (base) => ({
        ...base,
        color: centerChannelColorA(0.56),
        cursor: 'pointer',
        borderRadius: '50%',
        padding: '0',
        margin: '5px',
        '&:hover': {
            backgroundColor: centerChannelColorA(0.08),
            color: centerChannelColorA(0.72),
        },
    }),
    menu: (base) => ({
        ...base,
        backgroundColor: centerChannelBg,
        color: centerChannelColor,
        boxShadow: `0 0 0 1px ${centerChannelColorA(0.16)}, 0 4px 11px rgba(0, 0, 0, 0.1)`,
        zIndex: 9999,
    }),
    menuPortal: (base) => ({
        ...base,
        zIndex: 9999,
    }),
};

function TeamOptionLabel({option}: {option: TeamOption}) {
    const [showAvatar, setShowAvatar] = useState(Boolean(option.icon));

    const handleImageError = useCallback(() => {
        setShowAvatar(false);
    }, []);

    return (
        <div className='AcademySelectUser__label'>
            {showAvatar && option.icon && (
                <img
                    className='AcademySelectUser__avatar'
                    src={option.icon}
                    onError={handleImageError}
                    alt=''
                />
            )}
            <span>{option.displayName}</span>
            <span className='AcademySelectUser__teamBadge'>{'TEAM'}</span>
        </div>
    );
}

export default function SelectUser(props: Props) {
    const [selectedOptions, setSelectedOptions] = useState<UserOrTeamOption[]>([]);

    useEffect(() => {
        let cancelled = false;

        (async () => {
            const [users, teams] = await Promise.all([
                getProfilesByIds(props.userIDs),
                getTeamsByIds(props.teamIDs).then((list) => list.filter(Boolean)),
            ]);

            if (cancelled) {
                return;
            }

            const userOptions: UserOption[] = users.map((user: UserProfile) => ({
                value: user.id,
                label: user.username,
                avatar: getProfilePictureUrl(user.id, user.last_picture_update),
                isTeam: false as const,
            }));

            const teamOptions: TeamOption[] = teams.map((team) => ({
                value: team.id,
                label: team.name,
                displayName: team.display_name,
                icon: getTeamIconUrl(team.id, team.update_at),
                isTeam: true as const,
            }));

            setSelectedOptions([...userOptions, ...teamOptions]);
        })();

        return () => {
            cancelled = true;
        };
    }, [props.userIDs, props.teamIDs]);

    const loadOptions = async (inputValue: string): Promise<UserOrTeamOption[]> => {
        const [users, teams] = await Promise.all([
            getAutocompleteAllUsers(inputValue),
            searchTeams(inputValue),
        ]);

        const userOptions: UserOption[] = users.users.
            filter((user: UserProfile) => !user.is_bot).
            map((user: UserProfile) => ({
                value: user.id,
                label: user.username,
                avatar: getProfilePictureUrl(user.id, user.last_picture_update),
                isTeam: false as const,
            }));

        const teamOptions: TeamOption[] = teams.map((team) => ({
            value: team.id,
            label: team.name,
            displayName: team.display_name,
            icon: getTeamIconUrl(team.id, team.update_at),
            isTeam: true as const,
        }));

        return [...userOptions, ...teamOptions];
    };

    const formatOptionLabel = (option: UserOrTeamOption) => {
        if (option.isTeam) {
            return <TeamOptionLabel option={option}/>;
        }

        return (
            <div className='AcademySelectUser__label'>
                <img
                    className='AcademySelectUser__avatar'
                    src={option.avatar}
                    alt=''
                />
                {option.label}
            </div>
        );
    };

    const handleChange = (newValue: MultiValue<UserOrTeamOption>) => {
        const userIds: string[] = [];
        const teamIds: string[] = [];

        newValue.forEach((option) => {
            if (option.isTeam) {
                teamIds.push(option.value);
            } else {
                userIds.push(option.value);
            }
        });

        props.onChangeIDs(userIds, teamIds);
    };

    return (
        <div className='AcademySelectUser'>
            <AsyncSelect<UserOrTeamOption, true>
                isMulti={true}
                isClearable={false}
                isDisabled={props.disabled}
                value={selectedOptions}
                onChange={handleChange}
                loadOptions={loadOptions}
                formatOptionLabel={formatOptionLabel}
                placeholder='Search for people or teams'
                styles={selectStyles}
                defaultOptions={true}
                menuPortalTarget={typeof document === 'undefined' ? null : document.body}
                menuPosition='fixed'
            />
        </div>
    );
}
