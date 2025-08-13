import {USER_API} from "@entities/user/api/routes.ts";
import {http} from "@shared/api";
import type {User} from "@entities/user/model";

export async function getProfile() {
    // Обработка ошибки
    const { data } = await http.get<User>(USER_API.profile);
    return data;
}