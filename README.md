# Reverse the lines of a file

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/yovmiar19/reverse-lines-entry-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/yovmiar19/reverse-lines-entry-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun bounty "First to pass: reverse the lines of a file":
a Node 22 program (`main.ts`, plain JavaScript, standard library only, no
dependencies) that writes a text file's lines in reverse order.

Lines are separated by LF (U+000A) only. A trailing LF ends the last line
rather than starting an extra empty one, an empty input gives an empty
output, and every other byte of every line — CR, BOM, NUL, blanks, emoji —
is preserved exactly. The program works on raw bytes in a single backward
scan, copying each line once into one preallocated buffer, so a
1,000,000-line file is handled in well under a second.

## Run

```sh
node main.ts <input-file>   # reversed lines go to stdout
```

With no argument it reads the single `/input/<id>.in` file and writes
`/output/<id>.out`, which is how the make.fun grader runs it.
