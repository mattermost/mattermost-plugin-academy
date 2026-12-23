// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

type TeamMember = {
    roles?: string;
    scheme_admin?: boolean;
    delete_at?: number;
};

export type AdminRoleState = {
    entities?: {
        users?: {
            currentUserId?: string;
            profiles?: Record<string, {roles?: string}>;
        };
        teams?: {
            myMembers?: Record<string, TeamMember>;
        };
    };
};

function hasRole(roles: string | undefined, role: string): boolean {
    return (roles ?? '').split(' ').includes(role);
}

/** True for system admins and for admins of at least one team. For display only, not authorization. */
export function selectIsTeamOrSystemAdmin(state: AdminRoleState): boolean {
    const users = state.entities?.users;
    const currentUser = users?.profiles?.[users.currentUserId ?? ''];
    if (hasRole(currentUser?.roles, 'system_admin')) {
        return true;
    }

    return Object.values(state.entities?.teams?.myMembers ?? {}).some((member) => (
        !member.delete_at && (member.scheme_admin === true || hasRole(member.roles, 'team_admin'))
    ));
}
