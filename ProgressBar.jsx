import { useEffect, useState } from "react";

function ProgressBar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        (window.scrollY / totalHeight) * 100;

      setScroll(progress);
    };

    window.addEventListener("scroll", onScroll);

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 z-[9999] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500"
      style={{ width: `${scroll}%` }}
    ></div>
  );
}

export default ProgressBar;