import { t as create, v as immer, w as persist } from "./index-Dq_6sG3e.js";
const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const seedEvents = [
  {
    id: "evt-1",
    type: "file_created",
    description: "Created index.html",
    timestamp: Date.now() - 36e5 * 2
  },
  {
    id: "evt-2",
    type: "file_edited",
    description: "Edited style.css",
    timestamp: Date.now() - 36e5
  },
  {
    id: "evt-3",
    type: "theme_change",
    description: "Switched to void-dark theme",
    timestamp: Date.now() - 18e5
  }
];
const useActivityStore = create()(
  immer(
    persist(
      (set, get) => ({
        events: seedEvents,
        streak: 3,
        lastActiveDate: today,
        totalCodingTime: 124,
        filesEdited: 7,
        commitsToday: 2,
        addEvent: (type, description) => {
          const id = `evt-${Date.now()}`;
          set((state) => {
            state.events.unshift({
              id,
              type,
              description,
              timestamp: Date.now()
            });
          });
          get().updateStreak();
        },
        updateStreak: () => {
          const currentDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
          set((state) => {
            if (state.lastActiveDate === currentDate) return;
            const yesterday = /* @__PURE__ */ new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split("T")[0];
            if (state.lastActiveDate === yesterdayStr) {
              state.streak += 1;
            } else {
              state.streak = 1;
            }
            state.lastActiveDate = currentDate;
          });
        },
        incrementFilesEdited: () => {
          set((state) => {
            state.filesEdited += 1;
          });
        },
        incrementCommits: () => {
          set((state) => {
            state.commitsToday += 1;
          });
        },
        incrementCodingTime: (minutes) => {
          set((state) => {
            state.totalCodingTime += minutes;
          });
        }
      }),
      {
        name: "void-studio-activity",
        version: 1
      }
    )
  )
);
export {
  useActivityStore as u
};
