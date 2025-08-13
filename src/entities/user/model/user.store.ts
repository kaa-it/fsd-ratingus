import type {User} from "@entities/user/model/user.interface.ts";
import type {StateCreator} from "zustand";
import {createWithEqualityFn} from "zustand/traditional";
import {devtools} from "zustand/middleware/devtools";
import {getProfile} from "@entities/user/api/requests/get-profile.request.ts";

export type UserState = {
    profile?: User;
}

export type UserActions = {
    getProfile: () => void
}

type createUserStoreType = StateCreator<UserState & UserActions>;

const userSlice: createUserStoreType = (set) => ({
    profile: undefined,
    getProfile: async () => {
        const user = await getProfile();
        set({ profile: user });
    }
});

export const useUserStore = createWithEqualityFn<UserState & UserActions>()(
    devtools(userSlice, {
        name: "userStore"
    })
)