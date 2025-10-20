"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { MemberReport, MonthlyMembersStat } from "./data";

export async function getMemberStatistics(): Promise<MemberReport[]> {
  const res = await clientV1.get<MemberReport[]>(`/members/statistics`, {
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
    },
  });
  return res.data;
}

export async function getMemberGrowth(): Promise<MonthlyMembersStat[]> {
  const res = await clientV1.get<MonthlyMembersStat[]>(`/members/growth`, {
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
    },
  });
  return res.data;
}
