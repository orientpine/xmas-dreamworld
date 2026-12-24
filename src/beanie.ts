/** Official audio of "beanie", published by the VØVK topic channel. */
const VIDEO = "v5GmEEo4Z1Y";
const VOLUME = 22;
const PATIENCE = 12_000;

interface Player {
  playVideo(): void;
  pauseVideo(): void;
  setVolume(v: number): void;
}
interface PlayerApi {
  Player: new (id: string, options: object) => Player;
}
declare global {
  interface Window {
    YT?: PlayerApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/**
 * The song in YouTube's own player. YouTube requires the player to stay visible and
 * uncovered (200 px or more), so it lives in a small card; closing the card stops the music.
 */
export class Beanie {
  private player?: Player;
  private ready = false;
  private playing = false;
  private wanted = false;
  private failed = false;

  /** `onFail` runs when the song cannot be played, so other music can take over. */
  constructor(private readonly card: HTMLElement, private readonly onFail: () => void) {}

  play(): void {
    this.wanted = true;
    if (this.failed) return this.onFail();
    this.card.hidden = false;
    if (this.ready) this.player!.playVideo();
    else if (!this.player) this.load();
  }

  stop(): void {
    this.wanted = false;
    this.card.hidden = true;
    if (this.ready) this.player!.pauseVideo();
  }

  /** Louder for the climax, then back to a quiet background. */
  swell(on: boolean): void {
    if (this.ready) this.player!.setVolume(on ? VOLUME * 2.2 : VOLUME);
  }

  private load(): void {
    if (document.querySelector("#yt-api")) return;
    const script = Object.assign(document.createElement("script"), { id: "yt-api", src: "https://www.youtube.com/iframe_api" });
    script.onerror = () => this.fail("player script blocked");
    window.onYouTubeIframeAPIReady = () => {
      this.player = new window.YT!.Player("beanie-player", {
        width: 200,
        height: 200,
        videoId: VIDEO,
        host: "https://www.youtube-nocookie.com",
        playerVars: { playsinline: 1, loop: 1, playlist: VIDEO, rel: 0 },
        events: {
          onReady: () => {
            this.ready = true;
            this.player!.setVolume(VOLUME);
            if (this.wanted) this.player!.playVideo();
          },
          onStateChange: (e: { data: number }) => {
            this.playing = e.data === 1;
            this.card.classList.toggle("waiting", !this.playing);
          },
          onError: (e: { data: number }) => this.fail(`player error ${e.data}`),
        },
      });
    };
    document.head.append(script);
    // Phones may insist on a tap inside the player, so only a player that never loads counts as failed.
    setTimeout(() => {
      if (!this.ready) this.fail("player did not load");
    }, PATIENCE);
  }

  private fail(reason: string): void {
    if (this.failed) return;
    this.failed = true;
    console.info("beanie:", reason);
    this.card.hidden = true;
    if (this.wanted) this.onFail();
  }
}
