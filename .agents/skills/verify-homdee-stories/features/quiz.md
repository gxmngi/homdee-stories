# Scent quiz

## Sub-features

Five questions produce one of four Scent Passport profiles. Results link to an
article and offer a restart.

## How to get to it (user POV)

Open `/quiz` or follow its site CTA. Select one answer per question.

## Driving it with Playwright

Scope choices to the region named `แบบสำรวจโทนกลิ่น`. For the Fresh path,
click the first choice at each question and wait for the question to change.
After question five, check the region `บัตร Scent Passport ของคุณ` for its
`Fresh · โทนสดชื่น โปร่งโล่ง` heading. Check that the recommended reading
link points to `/articles/understanding-natural-scent-notes`. Capture the
result before clicking `ทำแบบสำรวจอีกครั้ง` and verify question one reappears.

## Gotchas

Motion transitions can briefly retain the previous question. Wait for each
question to change before choosing another answer. The external LINE CTA
requires no click to verify the quiz.
