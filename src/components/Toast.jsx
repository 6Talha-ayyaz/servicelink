export default function Toast({ message, isError, show }) {
  const classes = ['toast', show && 'show', isError && 'error'].filter(Boolean).join(' ');
  return <div className={classes}>{message}</div>;
}
