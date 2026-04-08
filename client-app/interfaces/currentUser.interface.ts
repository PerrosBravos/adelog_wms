import { GetCurrentUserQuery } from "@/graphql/graphql-types";

export interface ICurrentUser extends NonNullable<GetCurrentUserQuery['currentUser']['data']> {  }