import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { generateFantasyUsername } from "~/helpers/generateFantasyUsername";

type UserState = {
  username: string;
  setUsername: (username: string) => void;
  signetMessage: string;
  setSignetMessage: (message: string) => void;
  /** Set when user abandons the journey—permanent, blocks /eryndor and /6374 */
  journeyAbandoned: boolean;
  setJourneyAbandoned: (abandoned: boolean) => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      username: generateFantasyUsername(),
      setUsername: (username: string) => set({ username }),
      signetMessage: "",
      setSignetMessage: (message: string) => {
        set({ signetMessage: message });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      journeyAbandoned: false,
      setJourneyAbandoned: (abandoned: boolean) => set({ journeyAbandoned: abandoned }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      partialize: (state) => ({
        username: state.username,
        signetMessage: state.signetMessage,
        journeyAbandoned: state.journeyAbandoned,
      }),
    }
  )
);
