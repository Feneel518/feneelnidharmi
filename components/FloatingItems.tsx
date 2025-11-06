import { FC } from "react";

interface FloatingItemsProps {}

const FloatingItems: FC<FloatingItemsProps> = ({}) => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* --- Always visible (phones & up) --- */}
      {[
        [
          "💖",
          "10%",
          "8%",
          "8s",
          "12s",
          "1.06",
          "-.4s",
          "3xl",
          "text-rose-200/80",
        ],
        [
          "✨",
          "12%",
          "60%",
          "7.5s",
          "10s",
          "1.05",
          ".3s",
          "2xl",
          "text-yellow-200/80",
        ],
        [
          "🌸",
          "25%",
          "80%",
          "9s",
          "13s",
          "1.07",
          "1s",
          "3xl",
          "text-fuchsia-200/80",
        ],
        [
          "💫",
          "60%",
          "20%",
          "8s",
          "9s",
          "1.05",
          "-.3s",
          "2xl",
          "text-amber-200/80",
        ],
        [
          "⭐",
          "75%",
          "70%",
          "7.5s",
          "12s",
          "1.05",
          ".6s",
          "xl",
          "text-white/80",
        ],
        [
          "🌼",
          "85%",
          "40%",
          "9s",
          "14s",
          "1.07",
          "-.2s",
          "2xl",
          "text-rose-100/80",
        ],
      ].map(([icon, top, left, fy, dx, scale, delay, size, color], i) => (
        <div
          key={i}
          className="deco absolute"
          style={
            {
              top,
              left,
              "--fy": fy,
              "--dx": dx,
              "--scale": scale,
              "--delay": delay,
            } as any
          }>
          <div className="float-y">
            <div className="drift-x">
              <div className={`breathe ${color} text-${size}`}>{icon}</div>
            </div>
          </div>
        </div>
      ))}

      {/* --- Extra decorations (hidden on phones, show on sm+ or md+) --- */}
      <div className="hidden sm:block">
        {[
          [
            "💖",
            "15%",
            "25%",
            "8s",
            "12s",
            "1.06",
            "-.4s",
            "2xl",
            "text-rose-200/80",
          ],
          [
            "🌸",
            "35%",
            "10%",
            "9s",
            "13s",
            "1.07",
            "1s",
            "2xl",
            "text-fuchsia-200/80",
          ],
          [
            "⭐",
            "35%",
            "80%",
            "7.5s",
            "12s",
            "1.05",
            ".6s",
            "xl",
            "text-yellow-200/80",
          ],
          [
            "💫",
            "55%",
            "90%",
            "9.6s",
            "13s",
            "1.07",
            "-.6s",
            "2xl",
            "text-amber-200/80",
          ],
          [
            "🌼",
            "70%",
            "10%",
            "8.8s",
            "11s",
            "1.06",
            "-.7s",
            "2xl",
            "text-rose-100/80",
          ],
          [
            "✨",
            "85%",
            "85%",
            "8.5s",
            "10s",
            "1.05",
            "-.4s",
            "xl",
            "text-white/80",
          ],
        ].map(([icon, top, left, fy, dx, scale, delay, size, color], i) => (
          <div
            key={i}
            className="deco absolute"
            style={
              {
                top,
                left,
                "--fy": fy,
                "--dx": dx,
                "--scale": scale,
                "--delay": delay,
              } as any
            }>
            <div className="float-y">
              <div className="drift-x">
                <div className={`breathe ${color} text-${size}`}>{icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FloatingItems;
