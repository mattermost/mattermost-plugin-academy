// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {selectIsTeamOrSystemAdmin, type AdminRoleState} from './admin_role';

type Members = NonNullable<NonNullable<NonNullable<AdminRoleState['entities']>['teams']>['myMembers']>;

function stateWith(roles: string, myMembers: Members = {}): AdminRoleState {
    return {
        entities: {
            users: {
                currentUserId: 'me',
                profiles: {me: {roles}, other: {roles: 'system_user system_admin'}},
            },
            teams: {myMembers},
        },
    };
}

describe('selectIsTeamOrSystemAdmin', () => {
    it('is true for a system admin', () => {
        expect(selectIsTeamOrSystemAdmin(stateWith('system_user system_admin'))).toBe(true);
    });

    it('is true for an admin of any one team', () => {
        const members = {
            a: {roles: 'team_user', scheme_admin: false, delete_at: 0},
            b: {roles: 'team_user', scheme_admin: true, delete_at: 0},
        };
        expect(selectIsTeamOrSystemAdmin(stateWith('system_user', members))).toBe(true);
    });

    it('recognizes the explicit team_admin role', () => {
        expect(selectIsTeamOrSystemAdmin(stateWith('system_user', {a: {roles: 'team_user team_admin'}}))).toBe(true);
    });

    it('is false for an end user', () => {
        const members = {a: {roles: 'team_user', scheme_admin: false, delete_at: 0}};
        expect(selectIsTeamOrSystemAdmin(stateWith('system_user', members))).toBe(false);
    });

    it('ignores teams the user has left', () => {
        const members = {a: {roles: 'team_user team_admin', scheme_admin: true, delete_at: 1}};
        expect(selectIsTeamOrSystemAdmin(stateWith('system_user', members))).toBe(false);
    });

    it('is false when the state is not loaded', () => {
        expect(selectIsTeamOrSystemAdmin({})).toBe(false);
    });
});
