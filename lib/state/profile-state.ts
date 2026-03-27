"use client";

import { useCallback, useMemo, useState } from "react";

import type { ProfileState, StudioProfile } from "../types";

function buildProfileState(partial?: Partial<ProfileState>): ProfileState {
  const savedProfiles = partial?.savedProfiles ?? [];
  const activeProfileId =
    partial?.activeProfileId && savedProfiles.some((profile) => profile.id === partial.activeProfileId)
      ? partial.activeProfileId
      : partial?.draftProfile?.id ?? partial?.seedProfile?.id ?? null;

  return {
    seedProfile: partial?.seedProfile ?? null,
    draftProfile: partial?.draftProfile ?? null,
    savedProfiles,
    activeProfileId,
    readiness: partial?.readiness ?? "empty"
  };
}

export function useProfileState(initialState?: Partial<ProfileState>) {
  const [state, setState] = useState<ProfileState>(() => buildProfileState(initialState));

  const setDraftProfile = useCallback((draftProfile: StudioProfile | null) => {
    setState((current) =>
      buildProfileState({
        ...current,
        draftProfile,
        readiness: draftProfile ? "ready" : current.readiness
      })
    );
  }, []);

  const setActiveProfileId = useCallback((activeProfileId: string) => {
    setState((current) =>
      buildProfileState({
        ...current,
        activeProfileId
      })
    );
  }, []);

  const saveDraftProfile = useCallback(() => {
    setState((current) => {
      if (!current.draftProfile) {
        return current;
      }

      const existing = current.savedProfiles.filter((profile) => profile.id !== current.draftProfile?.id);

      return buildProfileState({
        ...current,
        savedProfiles: [current.draftProfile, ...existing],
        activeProfileId: current.draftProfile.id,
        readiness: "ready"
      });
    });
  }, []);

  const activeProfile = useMemo(
    () =>
      state.savedProfiles.find((profile) => profile.id === state.activeProfileId) ??
      state.draftProfile ??
      state.seedProfile,
    [state.activeProfileId, state.draftProfile, state.savedProfiles, state.seedProfile]
  );

  const actions = useMemo(
    () => ({
      setDraftProfile,
      setActiveProfileId,
      saveDraftProfile
    }),
    [saveDraftProfile, setActiveProfileId, setDraftProfile]
  );

  return [state, activeProfile, actions] as const;
}
