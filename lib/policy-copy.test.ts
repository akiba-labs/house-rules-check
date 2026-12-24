import assert from "node:assert/strict";
import test from "node:test";
import { homePageCopy } from "./policy-copy";
import { jstCalendarDate, policyHasStarted } from "./rules";

const visitorCopy = (today: string) => {
  const copy = homePageCopy(today);
  return [copy.title, copy.description, copy.eyebrow, copy.intro, copy.faqQuestion, copy.faqAnswer, copy.japanChecklistHeading].join("\n");
};

test("before 2026-11-20 JST, home copy keeps the countdown wording", () => {
  const copy = homePageCopy("2026-11-08");
  assert.equal(copy.started, false);
  assert.equal(copy.daysUntilPolicy, 12);
  assert.equal(copy.title, "Airbnb house rules checker — 12 days until Nov 20, 2026 (EN/日本語) · free");
  assert.match(copy.description, /^12 days until Nov 20, 2026:/);
  assert.match(copy.eyebrow, /12 days until Nov 20, 2026/);
  assert.match(copy.intro, /Yes — and you have 12 days until November 20, 2026\./);
  assert.equal(copy.faqQuestion, "How many days until Airbnb's Nov 20, 2026 house rules policy starts?");
  assert.match(copy.faqAnswer, /^12 days as of this page's last refresh/);
  assert.equal(copy.japanChecklistHeading, "Japan checklist before Nov 20");
  assert.equal(policyHasStarted("2026-11-19"), false);
});

test("on and after 2026-11-20 JST, home copy says the policy is already in effect", () => {
  for (const today of ["2026-11-20", "2026-12-24"]) {
    const copy = homePageCopy(today);
    const text = visitorCopy(today);
    assert.equal(copy.started, true, today);
    assert.equal(copy.daysUntilPolicy, 0, today);
    assert.equal(copy.title, "Airbnb house rules checker — policy in effect since Nov 20, 2026 (EN/日本語) · free");
    assert.match(copy.description, /^Policy in effect since Nov 20, 2026:/);
    assert.match(copy.eyebrow, /policy in effect since Nov 20, 2026/);
    assert.match(copy.intro, /already applies to reservations booked on or after November 20, 2026/);
    assert.match(copy.intro, /This free tool checks whether your Airbnb house rules are still allowed/);
    assert.equal(copy.faqQuestion, "Has Airbnb's Nov 20, 2026 house rules policy started?");
    assert.match(copy.faqAnswer, /^Yes\. It already applies to reservations booked on or after 2026-11-20/);
    assert.equal(copy.japanChecklistHeading, "Japan checklist");
    assert.doesNotMatch(text, /0 days until/);
    assert.doesNotMatch(text, /How many days until/);
    assert.match(text, /Not affiliated with Airbnb/);
  }
  assert.equal(policyHasStarted("2026-11-20"), true);
});

test("JST calendar date rolls at 15:00 UTC, so Nov 20 starts at midnight in Japan", () => {
  assert.equal(jstCalendarDate(new Date("2026-11-19T14:59:59.000Z")), "2026-11-19");
  assert.equal(jstCalendarDate(new Date("2026-11-19T15:00:00.000Z")), "2026-11-20");
  assert.equal(homePageCopy(jstCalendarDate(new Date("2026-11-19T14:59:59.000Z"))).started, false);
  assert.equal(homePageCopy(jstCalendarDate(new Date("2026-11-19T15:00:00.000Z"))).started, true);
});
