import { Action, ActionPanel, Icon, Widget, launchCommand, LaunchType } from "@raycast/api";
import { useFetch } from "@raycast/utils";
import { ScheduleData } from "../types";
import { isSchedule } from "../components/Schedule";
import { formatDayMonth } from "../utils";

export default function NextGameWidget() {
  const { isLoading, data } = useFetch<ScheduleData>("https://api.unwi.se/sport/mff/schedule", {
    keepPreviousData: true,
  });

  // A widget card pages through at most 12 items (1-4 per page depending on
  // card width), so pass the 12 next games and let Raycast paginate them.
  const games = isSchedule(data) ? data.unplayed.slice(0, 12) : [];

  return (
    <Widget.List
      layout={Widget.List.Layout.Rows}
      isLoading={isLoading}
      actions={
        <ActionPanel>
          <Action
            title="Open Malmö FF"
            icon={Icon.SoccerBall}
            onAction={() => launchCommand({ name: "index", type: LaunchType.UserInitiated })}
          />
        </ActionPanel>
      }
    >
      {games.map((game) => (
        <Widget.List.Item
          key={`${game.date}-${game.homeSlug}-${game.awaySlug}`}
          id={`${game.date}-${game.homeSlug}-${game.awaySlug}`}
          title={`${game.homeTeamShort} - ${game.awayTeamShort}`}
          accessories={[{ text: formatDayMonth(game.timestamp) }]}
          icon={Icon.SoccerBall}
        />
      ))}
      {games.length === 0 && !isLoading && (
        <Widget.EmptyState title="No upcoming games" subtitle="Malmö FF has no scheduled games right now" />
      )}
    </Widget.List>
  );
}
