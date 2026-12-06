import { useEffect, useRef } from 'react';

export function BookingDone({ result, fmt }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.focus(); }, []);
  const d = new Date(result.start_time);
  const link = <a href={result.video}>{result.video}</a>;
  return (
    <div className="done" tabIndex={-1} ref={ref}>
      <h3>You are booked.</h3>
      <p>{fmt.longDay.format(d)} at {fmt.time.format(d)}, your time.</p>
      {result.emailed
        ? <p>The invite is on its way to {result.email}. Join the call here: {link}</p>
        : <p>The invite email did not go out, so keep this link for the call: {link}</p>}
    </div>
  );
}
