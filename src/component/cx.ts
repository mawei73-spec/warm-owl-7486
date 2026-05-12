export default function cx(...args: (string | boolean | undefined)[]) {
  return args.filter(Boolean).join(' ')
}
