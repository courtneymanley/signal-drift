/*
  ENTRIES — generated from the annotation working file. Edit the words here
  freely; the structure is what app.js reads.

  Every capture carries two separate things (per the CMM 502 annotation sheet):
    record      source, format, byline, published, captured. A record could be
                written by someone who has never seen the rest of the collection.
    annotation  what the image can't say. Its form depends on the capture's
                status under the Capture Rule:

      chains             marginalia: numbered pins on the capture, notes in the margin
                         (marks: [{x, y, note}], x/y are % of the screenshot)
                         plus `change`, the point of change from the capture before
      sequences          three captures in order, no words (records only)
      grids              several isolated captures, one caption for the pile
      crops              the whole capture small, the detail enlarged
                         (boxes: [{x0, y0, x1, y1, label, detail}])
      isolatedCaptures   a few words placed inside the frame (words: {text, x, y})
      outOfScope         the default caption below, on purpose

  Redactions are baked into the image files, not drawn over them in CSS, so
  nothing covered here can be recovered by saving the image.
*/

const chains = [
  {
    "id": "c01",
    "title": "Measles deaths, Pennsylvania",
    "relationship": "both",
    "divergencePoint": "How many people measles has killed in Pennsylvania this year, and whether each death counts.",
    "items": [
      {
        "id": "IMG_0532",
        "date": "2026-08-26",
        "image": "images/IMG_0532.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CBS News. Headline: 2 fatal measles cases reported in Pennsylvania amid record high cases in the U.S.",
        "record": {
          "source": "CBS News",
          "format": "Apple News video article",
          "byline": "none visible",
          "published": "Aug 26, 2026, 9:40 am EDT",
          "captured": "2026-08-26 14:04"
        },
        "role": "start",
        "marks": [
          {
            "x": 30,
            "y": 27,
            "note": "The headline calls them “fatal cases.” The story underneath calls them deaths. It's the same two people, but the headline keeps a little distance."
          },
          {
            "x": 19,
            "y": 49,
            "note": "It went up at 9:40 in the morning. It reached me at 2:04 that afternoon."
          },
          {
            "x": 40,
            "y": 83,
            "note": "“Linked to measles.” Keep an eye on that phrase. It keeps changing as the story moves."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0582",
        "date": "2026-08-30",
        "image": "images/IMG_0582.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CBS News. Headline: What to know about the measles-related deaths in Pennsylvania",
        "record": {
          "source": "CBS News",
          "format": "Apple News video explainer",
          "byline": "none visible",
          "published": "Aug 28, 2026, 8:01 am EDT",
          "captured": "2026-08-30 12:25"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 31,
            "note": "Now they're “measles-related” deaths."
          },
          {
            "x": 46,
            "y": 76,
            "note": "“Measles-associated.” That's the third way of saying it in two days. It's also the first time I see the county named."
          },
          {
            "x": 40,
            "y": 87,
            "note": "Same outlet, same two deaths. Only the wording moved."
          }
        ],
        "change": "Point of change: the number stays at two, but the words around it keep shifting. “Fatal cases” becomes “measles-related,” then “measles-associated.” Each one sounds a little less sure."
      },
      {
        "id": "IMG_0578",
        "date": "2026-08-30",
        "image": "images/IMG_0578.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: HuffPost. Headline: RFK Jr. Torches 'Demagogue' Politicians And Media 'Trying To Scare' Americans About Measles",
        "record": {
          "source": "HuffPost",
          "format": "Apple News article",
          "byline": "Pocharapon Neammanee",
          "published": "08/29/2026, 6:28 pm EDT",
          "captured": "2026-08-30 12:23"
        },
        "role": "contests",
        "marks": [
          {
            "x": 33,
            "y": 25,
            "note": "This went up the evening after the explainer."
          },
          {
            "x": 65,
            "y": 33,
            "note": "Here, the official message is that the scare is the real story."
          },
          {
            "x": 48,
            "y": 44,
            "note": "There's no count and no county. By then, two deaths had been reported, and this version is arguing about whether any of it can be trusted."
          }
        ],
        "change": "Diverges: this one doesn't argue with the deaths. It argues with the coverage. It's talking about measles coverage in general, not Pennsylvania by name."
      },
      {
        "id": "IMG_0828",
        "date": "2026-09-14",
        "image": "images/IMG_0828.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Masthead not in frame. Headline: The measles-stricken mother who lost her newborn son",
        "record": {
          "source": "Masthead not in frame",
          "format": "Apple News article",
          "byline": "Tom Bartlett",
          "published": "Aug 30, 2026, 7:20 pm ET",
          "captured": "2026-09-14 16:45"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 61,
            "note": "This is where the numbers become a family. A mother lost her baby, and the family is telling their story."
          },
          {
            "x": 71,
            "y": 77,
            "note": "“Controversy.” Her loss is now sitting in the middle of a fight inside Pennsylvania."
          },
          {
            "x": 50,
            "y": 91,
            "note": "There's no masthead in the frame, so I can't tell you who published this from the capture alone."
          }
        ],
        "change": "Point of change: for the first time, there's a person at the center of this. The count becomes a mother who lost her newborn son. It's also the first time I see the word “controversy.”"
      },
      {
        "id": "IMG_0695",
        "date": "2026-09-04",
        "image": "images/IMG_0695.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Wall Street Journal. Headline: How the Death of a Newborn Has Inflamed a Debate Over Vaccination",
        "record": {
          "source": "The Wall Street Journal",
          "format": "Apple News article",
          "byline": "Jennifer Calfas",
          "published": "Sep 4, 2026, 3:06 pm EDT (updated)",
          "captured": "2026-09-04 16:06"
        },
        "role": "contests",
        "marks": [
          {
            "x": 48,
            "y": 28,
            "note": "Here he's a newborn, not a number in a count."
          },
          {
            "x": 45,
            "y": 40,
            "note": "The coroner and the state are two public offices with two different findings, about the same child."
          },
          {
            "x": 40,
            "y": 79,
            "note": "The county from the explainer is back. Now it's named as the center of the outbreak."
          }
        ],
        "change": "Diverges: now the disagreement is inside government. The local coroner and the state reached different findings, so even the official version has two versions. And they're about one baby."
      },
      {
        "id": "IMG_0820",
        "date": "2026-09-13",
        "image": "images/IMG_0820.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: NBC News. Headline: Pennsylvania woman dies from measles complications, state's third death this year",
        "record": {
          "source": "NBC News",
          "format": "Apple News article",
          "byline": "Jane Weaver",
          "published": "Sep 13, 2026, 1:51 pm EDT",
          "captured": "2026-09-13 17:49"
        },
        "role": "revises",
        "marks": [
          {
            "x": 20,
            "y": 82,
            "note": "It was published at 1:51 pm. I saw it about four hours later."
          },
          {
            "x": 44,
            "y": 69,
            "note": "“Third death this year.” I keep wondering who's in that count, and who isn't."
          },
          {
            "x": 50,
            "y": 78,
            "note": "The frame pulls back from one county to the whole country."
          }
        ],
        "change": "Point of change: another person has died, a woman this time, and now there's a running total. With the coroner and the state still split on the newborn, I can't tell from these captures whether he's one of the three."
      },
      {
        "id": "IMG_1202",
        "date": "2026-09-30",
        "image": "images/IMG_1202.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Asheville Citizen Times. Headline: What to know about measles in NC with Pennsylvania outbreak announced",
        "record": {
          "source": "Asheville Citizen Times",
          "format": "Apple News article",
          "byline": "Iris Seaton",
          "published": "Sep 23, 2026, 12:34 pm EDT",
          "captured": "2026-09-30 18:56"
        },
        "role": "revises",
        "marks": [
          {
            "x": 40,
            "y": 30,
            "note": "“Measles in NC” is the hook. A North Carolina paper is telling its readers about Pennsylvania."
          },
          {
            "x": 12,
            "y": 49,
            "note": "25 new positive cases since Sept. 18."
          },
          {
            "x": 50,
            "y": 61,
            "note": "Nationally, measles is up, “including those of Pennsylvania and Utah.” By now, Pennsylvania is part of a sentence about somewhere else."
          }
        ],
        "change": "Point of change: Pennsylvania's outbreak shows up in a North Carolina paper. It comes with 25 new cases since Sept. 18 and a national frame."
      },
      {
        "id": "Pennsylvania confirms a fifth death associated with widening measles outbreak",
        "date": "2026-09-30",
        "image": "images/Pennsylvania confirms a fifth death associated with widening measles outbreak.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Philadelphia Inquirer. Headline: Pennsylvania confirms a fifth death associated with widening measles outbreak",
        "record": {
          "source": "The Philadelphia Inquirer",
          "format": "Apple News article",
          "byline": "Aubrey Whelan",
          "published": "Sep 30, 2026",
          "captured": "2026-09-30 18:43"
        },
        "role": "revises",
        "marks": [
          {
            "x": 40,
            "y": 28,
            "note": "“Fifth death.” When I captured the NBC story on Sept. 13, it was the third."
          },
          {
            "x": 40,
            "y": 36,
            "note": "An unvaccinated Lancaster County resident. This is someone new, and their county is named."
          },
          {
            "x": 40,
            "y": 78,
            "note": "“Fifth death linked to a statewide outbreak.” The story belongs to the whole state now."
          }
        ],
        "change": "Point of change: three deaths on Sept. 13 became five by Sept. 30, and the story grew from one county to the whole state. The captures still don't tell me whether the newborn is one of the five."
      },
      {
        "id": "IMG_0021",
        "date": "2026-11-11",
        "image": "images/IMG_0021.jpg",
        "w": 720,
        "h": 1392,
        "alt": "Screenshot: NBC Nightly News with Tom Llamas. Headline: All 8 of her children got measles. She has no regrets.",
        "record": {
          "source": "NBC Nightly News with Tom Llamas",
          "format": "Facebook post (video)",
          "byline": "Erin McLaughlin (reporting, per post text)",
          "published": "posted 23 hours before capture",
          "captured": "2026-11-11 15:37"
        },
        "redaction": "Covered the top strip, which shows blurred remnants of the previous post's reaction buttons, and a sliver of the next post at the bottom.",
        "role": "revises",
        "marks": [
          {
            "x": 55,
            "y": 21,
            "note": "Lancaster is now “the epicenter of a deadly outbreak,” but I no longer see a death count."
          },
          {
            "x": 40,
            "y": 46.5,
            "note": "“She has no regrets.” I see the focus shifting from the deaths to a mother's choice."
          },
          {
            "x": 45,
            "y": 86.5,
            "note": "“We did a lot of research, reading.” I'm getting her account in her own words."
          }
        ],
        "change": "Point of change: the running count disappears. Five deaths on Sept. 30 become “a deadly outbreak,” while the stakes grow. After 26 years, the U.S. “could be on the verge” of losing its measles-elimination status. I'm now reading about a mother whose eight children got measles, rather than someone who died. She says she has no regrets."
      }
    ]
  },
  {
    "id": "c02",
    "title": "Thyroid tablet recall",
    "relationship": "both",
    "divergencePoint": "Whether a nationwide thyroid tablet recall happened, and how serious it is.",
    "items": [
      {
        "id": "IMG_0514",
        "date": "2026-08-25",
        "image": "images/IMG_0514.jpg",
        "w": 720,
        "h": 574,
        "alt": "Screenshot: NBC 5 Chicago, via Google. Headline: Thyroid pills recalled nationwide because they could be 'superpotent,' lead to hyperthyroidism",
        "record": {
          "source": "NBC 5 Chicago, via Google",
          "format": "Lock-screen notification",
          "byline": "none",
          "published": "\"now\"",
          "captured": "2026-08-25 20:47"
        },
        "role": "start",
        "marks": [
          {
            "x": 12,
            "y": 80,
            "note": "Google delivered it, but the credit goes to a Chicago TV station."
          },
          {
            "x": 46,
            "y": 85,
            "note": "The whole story fits in three lines on my lock screen."
          },
          {
            "x": 89,
            "y": 77,
            "note": "“now.” There's no page yet, and nothing telling a patient what to do."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0515",
        "date": "2026-08-25",
        "image": "images/IMG_0515.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: NBC Chicago. Headline: Thyroid tablets recalled because they could be 'superpotent,' lead to hyperthyroidism",
        "record": {
          "source": "NBC Chicago",
          "format": "Web article (nbcchicago.com)",
          "byline": "Francie Swidler",
          "published": "Aug 25, 2026, updated 11:47 am",
          "captured": "2026-08-25 20:47"
        },
        "role": "revises",
        "marks": [
          {
            "x": 13,
            "y": 38,
            "note": "It's filed under Recalls. A local station is covering a national recall."
          },
          {
            "x": 48,
            "y": 60,
            "note": "This is the one line a patient needs: don't stop taking it. The alert left it out."
          },
          {
            "x": 60,
            "y": 68,
            "note": "It was updated at 11:47 am. The push reached me nine hours later."
          }
        ],
        "change": "Point of change: the alert left out the instruction, and the article puts it back. Don't stop taking the medication without talking to a doctor first."
      },
      {
        "id": "IMG_1050",
        "date": "2026-09-23",
        "image": "images/IMG_1050.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: WOODTV.com and Google AI Overview. Headline: Thyroid medication recall classified under FDA's most urgent level",
        "record": {
          "source": "WOODTV.com and Google AI Overview",
          "format": "Google search results, opened from a notification",
          "byline": "WOODTV.com / Google",
          "published": "6 hours before capture",
          "captured": "2026-09-23 23:46"
        },
        "redaction": "Covered my own account photo.",
        "sources": [
          {
            "text": "FDA recall notice: Vitruvias Therapeutics, Thyroid Tablets USP 30 mg, lot 504950, potential super potency. FDA publish date Aug. 24, 2026.",
            "url": "https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/vitruvias-therapeutics-inc-issues-nationwide-recall-one-lot-thyroid-tablets-usp-30-mg-due-potential"
          }
        ],
        "role": "contests",
        "marks": [
          {
            "x": 44,
            "y": 10,
            "note": "Four weeks later, I searched the manufacturer's name myself."
          },
          {
            "x": 37,
            "y": 38,
            "note": "The news result says the recall is now at the FDA's most urgent level."
          },
          {
            "x": 46,
            "y": 65,
            "note": "Right below it, Google's AI Overview says it found no recent or major recall. The FDA's own notice says otherwise."
          }
        ],
        "change": "Diverges: two versions on one screen. The news result says the recall got more serious. The AI Overview says there's no recall to find. The FDA posted its recall notice for Vitruvias thyroid tablets on Aug. 24, the day before my first capture. The AI version is the one that's wrong."
      }
    ]
  },
  {
    "id": "c03",
    "title": "CDC fatigue report",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_0830",
        "date": "2026-09-14",
        "image": "images/IMG_0830.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: NBC News. Headline: Why are Americans so tired so often? New CDC report highlights who's feeling it most",
        "record": {
          "source": "NBC News",
          "format": "Apple News video article",
          "byline": "Gina Vivinetto",
          "published": "Sep 13, 2026, 10:00 am EDT",
          "captured": "2026-09-14 16:47"
        },
        "role": "start",
        "marks": [
          {
            "x": 50,
            "y": 38,
            "note": "A stock photo. Hold onto it, because it comes back."
          },
          {
            "x": 45,
            "y": 64,
            "note": "The article is asking who's tired."
          },
          {
            "x": 29,
            "y": 97,
            "note": "The number is down in the body: about 71.5%."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0834",
        "date": "2026-09-14",
        "image": "images/IMG_0834.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: NBC News. Headline: CDC finds that nearly 3 in 4 U.S. adults report struggling with fatigue",
        "record": {
          "source": "NBC News",
          "format": "Apple News video segment",
          "byline": "none visible",
          "published": "Mon, Sep 14",
          "captured": "2026-09-14 16:49"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 36,
            "note": "It's the same photo, now on a video segment."
          },
          {
            "x": 65,
            "y": 51,
            "note": "71.5% becomes “nearly 3 in 4.” It's easier to say, and a little less exact."
          },
          {
            "x": 48,
            "y": 85,
            "note": "Who's feeling it most drops out, and sleep tips take its place."
          }
        ],
        "change": "Point of change: the percentage rounds up into the headline, and the question changes from who's tired to what you can do about it."
      }
    ]
  },
  {
    "id": "c04",
    "title": "Young donors' stem cells",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_0570",
        "date": "2026-08-30",
        "image": "images/IMG_0570.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Apple News editors. Headline: Women may have a window of opportunity to prevent Alzheimer's (plus a New Scientist teaser on teenage stem cells)",
        "record": {
          "source": "Apple News editors",
          "format": "Curated hub, \"Health & Wellness / The Science of Aging\"",
          "byline": "Apple News editors",
          "published": "9h ago (top card)",
          "captured": "2026-08-30 12:19"
        },
        "role": "start",
        "marks": [
          {
            "x": 37,
            "y": 27,
            "note": "Editors picked this for a section called “The Science of Aging.”"
          },
          {
            "x": 33,
            "y": 88,
            "note": "The teaser says “teenage.”"
          },
          {
            "x": 77,
            "y": 87,
            "note": "It's the same photo as the article below."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0571",
        "date": "2026-08-30",
        "image": "images/IMG_0571.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: New Scientist. Headline: Frailty can be eased with an infusion of stem cells from young people",
        "record": {
          "source": "New Scientist",
          "format": "Apple News article",
          "byline": "David Cox",
          "published": "27 February 2026",
          "captured": "2026-08-30 12:19"
        },
        "role": "revises",
        "marks": [
          {
            "x": 45,
            "y": 40,
            "note": "The article itself says “young people.”"
          },
          {
            "x": 25,
            "y": 64,
            "note": "It's dated February. It reached me at the end of August."
          },
          {
            "x": 50,
            "y": 79,
            "note": "Same two walkers on the coast."
          }
        ],
        "change": "Point of change: the teaser makes the donors younger and the story sound new. The article is six months old."
      }
    ]
  },
  {
    "id": "c05",
    "title": "One Prevention story, two headlines",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_0697",
        "date": "2026-09-04",
        "image": "images/IMG_0697.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Prevention. Headline: The Invincibility Fallacy",
        "record": {
          "source": "Prevention",
          "format": "Apple News article",
          "byline": "Beth Howard",
          "published": "not visible",
          "captured": "2026-09-04 16:13"
        },
        "role": "start",
        "marks": [
          {
            "x": 37,
            "y": 34,
            "note": "This one has an essay title."
          },
          {
            "x": 65,
            "y": 45,
            "note": "The essay argues that a sense of control can be false."
          },
          {
            "x": 70,
            "y": 76,
            "note": "Remember the cape."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0698",
        "date": "2026-09-04",
        "image": "images/IMG_0698.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Apple News feed (Prevention card). Headline: I Was the 'Epitome of Health', So I Skipped One Routine Screening. I Woke Up to a Nightmare.",
        "record": {
          "source": "Apple News feed (Prevention card)",
          "format": "Apple News feed",
          "byline": "Beth Howard",
          "published": "8h ago",
          "captured": "2026-09-04 16:13"
        },
        "role": "revises",
        "marks": [
          {
            "x": 38,
            "y": 16,
            "note": "In the feed, it's a first-person story about skipping a screening."
          },
          {
            "x": 25,
            "y": 25,
            "note": "The byline is the same."
          },
          {
            "x": 77,
            "y": 17,
            "note": "So is the cape."
          }
        ],
        "change": "Point of change: the feed card turns an argument into a confession. Same writer, same image. I captured the two 13 seconds apart."
      }
    ]
  },
  {
    "id": "c06",
    "title": "Rabies",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "Linked by rising coverage of one illness as it reaches my region, not by a single event.",
    "items": [
      {
        "id": "IMG_0729",
        "date": "2026-09-06",
        "image": "images/IMG_0729.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CNN. Headline: Nearly 300 people exposed to goats with rabies at mobile petting zoo",
        "record": {
          "source": "CNN",
          "format": "Facebook post",
          "byline": "page post",
          "published": "1d before capture",
          "captured": "2026-09-06 12:59"
        },
        "redaction": "Covered the top strip, which is the end of an unrelated post about a child. It isn't part of this story.",
        "role": "start",
        "marks": [
          {
            "x": 16,
            "y": 25,
            "note": "This was posted a day before I captured it."
          },
          {
            "x": 33,
            "y": 28,
            "note": "North Carolina is only in the post text."
          },
          {
            "x": 46,
            "y": 84,
            "note": "The graphic carries the number and the goats, but not the state."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0776",
        "date": "2026-09-10",
        "image": "images/IMG_0776.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CDC (.gov), via Google. Headline: Nationwide Increase in Reported Human Rabies Exposures: Rabies Post-exposure Prophylaxis Administration",
        "record": {
          "source": "CDC (.gov), via Google",
          "format": "Google search result, opened from a notification",
          "byline": "CDC Health Alert Network",
          "published": "2 hours before capture",
          "captured": "2026-09-10 18:46"
        },
        "redaction": "Covered my own account photo.",
        "role": "revises",
        "marks": [
          {
            "x": 23,
            "y": 23,
            "note": "It reached me as a Google notification, not a news story."
          },
          {
            "x": 46,
            "y": 34,
            "note": "Nationwide. There's no state, no event and no animal."
          },
          {
            "x": 65,
            "y": 52,
            "note": "“In response to recent…” The reason gets cut off at the edge."
          }
        ],
        "change": "Point of change: the petting zoo, the goats and North Carolina all drop out. What's left is a trend across the whole country."
      },
      {
        "id": "IMG_0778",
        "date": "2026-09-11",
        "image": "images/IMG_0778.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: 101.5 WPDH. Headline: Bat tests positive for rabies in the Hudson Valley",
        "record": {
          "source": "101.5 WPDH",
          "format": "Facebook post (Local News)",
          "byline": "page post",
          "published": "1d before capture",
          "captured": "2026-09-11 10:18"
        },
        "redaction": "Covered the reaction counts from the post above it.",
        "role": "revises",
        "marks": [
          {
            "x": 77,
            "y": 14,
            "note": "Hudson Valley health officials. It's a new place and a new animal."
          },
          {
            "x": 50,
            "y": 54,
            "note": "This is local news, in my region."
          },
          {
            "x": 50,
            "y": 70,
            "note": "The details are in the comments, not the post."
          }
        ],
        "change": "Point of change: the national trend comes back as something happening here. It reads like its own story, not the next chapter of the first one."
      },
      {
        "id": "IMG_1155",
        "date": "2026-09-29",
        "image": "images/IMG_1155.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: lohud (Rockland/Westchester Journal News). Headline: Rabies warning issued after coyote bites Westchester woman",
        "record": {
          "source": "lohud (Rockland/Westchester Journal News)",
          "format": "Apple News article",
          "byline": "Nancy Cutler",
          "published": "Sep 25, 2026, 4:09 pm EDT",
          "captured": "2026-09-29 10:50"
        },
        "role": "revises",
        "marks": [
          {
            "x": 52,
            "y": 39,
            "note": "A regional paper, two weeks after the national alert."
          },
          {
            "x": 23,
            "y": 45.6,
            "note": "It's local officials talking now, not a national outlet."
          },
          {
            "x": 33,
            "y": 56.7,
            "note": "The closer it gets to home, the finer the detail gets: a trail, a street, a day. And a woman who was bitten."
          }
        ],
        "change": "Point of change: two weeks after the national alert, there's a second local event, a coyote in Westchester. The closer the story gets, the more specific it gets about place."
      }
    ]
  },
  {
    "id": "c07",
    "title": "Dengue, Hillsborough County",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_0819",
        "date": "2026-09-13",
        "image": "images/IMG_0819.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: dr.beachgem10. Headline: Locally acquired Dengue Fever \"Epicenter\" Hillsborough Florida",
        "record": {
          "source": "dr.beachgem10",
          "format": "Instagram Reel",
          "byline": "creator",
          "published": "on-screen date 9/10/26",
          "captured": "2026-09-13 11:46"
        },
        "redaction": "Covered a private user's handle in the \"Liked by\" line.",
        "role": "start",
        "marks": [
          {
            "x": 38,
            "y": 17,
            "note": "The place and the warning share one banner on the screen."
          },
          {
            "x": 50,
            "y": 45,
            "note": "There's no agency, outlet or byline in the frame. The authority here is a face."
          },
          {
            "x": 89,
            "y": 7.5,
            "note": "The creator dated it three days before I saw it."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1090",
        "date": "2026-09-25",
        "image": "images/IMG_1090.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Washington Post. Headline: Florida counties declare emergency over 'wildly unusual' dengue outbreak",
        "record": {
          "source": "The Washington Post",
          "format": "Apple News article",
          "byline": "Alex DeLuca",
          "published": "Sep 25, 2026, 2:39 pm",
          "captured": "2026-09-25 18:02"
        },
        "role": "revises",
        "marks": [
          {
            "x": 14,
            "y": 30,
            "note": "Now it's an emergency, declared by counties."
          },
          {
            "x": 10,
            "y": 43.5,
            "note": "A woman's death is folded into a clause: “killed one woman in Tampa.”"
          },
          {
            "x": 46,
            "y": 82,
            "note": "The CDC only shows up in the photo credit."
          }
        ],
        "change": "Point of change: one creator's warning becomes an official emergency, and now someone has died."
      },
      {
        "id": "IMG_1091",
        "date": "2026-09-25",
        "image": "images/IMG_1091.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Tampa Bay Times (masthead scrolling out of frame). Headline: Tampa woman is first dengue fever death recorded in Florida",
        "record": {
          "source": "Tampa Bay Times (masthead scrolling out of frame)",
          "format": "Apple News article",
          "byline": "Lane DeGregory, Lauren Peace",
          "published": "Sep 18, 2026, 5:21 pm",
          "captured": "2026-09-25 18:02"
        },
        "role": "revises",
        "marks": [
          {
            "x": 38,
            "y": 21,
            "note": "“First … recorded in Florida.”"
          },
          {
            "x": 58,
            "y": 31,
            "note": "“First in Tampa Bay in almost a century.”"
          },
          {
            "x": 48,
            "y": 90,
            "note": "“First … in the state this year.” That's three different firsts on one screen, for one woman."
          }
        ],
        "change": "Point of change: I went back a week to the local paper. Here the woman who died has a name and a family, and “first” means three different things depending on which line you read. It was published a week before the Post story. I found it 24 seconds after."
      }
    ]
  },
  {
    "id": "c08",
    "title": "Brain-eating amoeba, North Carolina",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_1096",
        "date": "2026-09-25",
        "image": "images/IMG_1096.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The News & Observer (McClatchy). Headline: Central NC family starts fundraiser for teen hospitalized with brain-eating amoeba",
        "record": {
          "source": "The News & Observer (McClatchy)",
          "format": "Web article, mobile browser",
          "byline": "Twumasi Duah-Mensah",
          "published": "Aug 28, 2026, 6:16 pm",
          "captured": "2026-09-25 18:08"
        },
        "role": "start",
        "marks": [
          {
            "x": 50,
            "y": 46,
            "note": "It's filed as local news."
          },
          {
            "x": 46,
            "y": 56,
            "note": "This is the family's version: a fundraiser for their teen."
          },
          {
            "x": 46,
            "y": 80,
            "note": "It was published Aug. 28. I didn't find it until Sept. 25."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1097",
        "date": "2026-09-25",
        "image": "images/IMG_1097.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: ABC News. Headline: North Carolina teen critically ill (brain-eating amoeba, per state health officials)",
        "record": {
          "source": "ABC News",
          "format": "Facebook post",
          "byline": "page post",
          "published": "Aug 28",
          "captured": "2026-09-25 18:08"
        },
        "redaction": "Covered the comment box, which shows my own Facebook name.",
        "role": "revises",
        "marks": [
          {
            "x": 29,
            "y": 11,
            "note": "Same day as the fundraiser story."
          },
          {
            "x": 38,
            "y": 22,
            "note": "In the official version, no name is released."
          },
          {
            "x": 48,
            "y": 31,
            "note": "The prognosis comes straight from the state."
          }
        ],
        "change": "Point of change: the family's fundraiser becomes the state's statement. The family gives you a way to help. The state gives a prognosis, and no name."
      }
    ]
  },
  {
    "id": "c09",
    "title": "A flu season without a push",
    "relationship": "revised",
    "divergencePoint": null,
    "items": [
      {
        "id": "IMG_0586",
        "date": "2026-08-30",
        "image": "images/IMG_0586.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: HuffPost (Wellness). Headline: You Can Get Your Flu Shot Right Now, Despite The Government's Radio Silence",
        "record": {
          "source": "HuffPost (Wellness)",
          "format": "Apple News article",
          "byline": "Jillian Wilson",
          "published": "08/28/2026, 7:00 am EDT",
          "captured": "2026-08-30 12:26"
        },
        "role": "start",
        "marks": [
          {
            "x": 50,
            "y": 33,
            "note": "“Radio silence.” What's missing is the news."
          },
          {
            "x": 50,
            "y": 41.5,
            "note": "The deck names who's being quiet."
          },
          {
            "x": 50,
            "y": 51,
            "note": "It's late August, before the season starts."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1094",
        "date": "2026-09-25",
        "image": "images/IMG_1094.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Wall Street Journal. Headline: What to Know About a Flu Season Without a Flu-Shot Push",
        "record": {
          "source": "The Wall Street Journal",
          "format": "Apple News article",
          "byline": "Sabrina Siddiqui",
          "published": "Sep 23, 2026, 2:38 pm EDT",
          "captured": "2026-09-25 18:04"
        },
        "role": "revises",
        "marks": [
          {
            "x": 48,
            "y": 32,
            "note": "Radio silence is now “a flu season without a flu-shot push.”"
          },
          {
            "x": 48,
            "y": 43,
            "note": "Now the stakes are named: deaths, and children."
          },
          {
            "x": 48,
            "y": 79,
            "note": "The number is in the photo caption."
          }
        ],
        "change": "Point of change: a service piece about where to get a shot becomes a story about what happens without the campaign. Four weeks later, the silence has consequences."
      }
    ]
  },
  {
    "id": "c10",
    "title": "Orange County drill outbreak",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "Same event, one county: a possible outbreak becomes a confirmed one.",
    "items": [
      {
        "id": "IMG_1201",
        "date": "2026-09-30",
        "image": "images/IMG_1201.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: News 12 Hudson Valley. Headline: Orange County investigates possible mass food poisoning among employees after emergency drill",
        "record": {
          "source": "News 12 Hudson Valley",
          "format": "Web article (hudsonvalley.news12.com)",
          "byline": "Blaise Gomez",
          "published": "Sep 15, 2026, 4:42 PM",
          "captured": "2026-09-30 18:54"
        },
        "role": "start",
        "marks": [
          {
            "x": 40,
            "y": 36,
            "note": "A drill, and then possible mass food poisoning among the employees."
          },
          {
            "x": 40,
            "y": 50,
            "note": "It was published Sept. 15 and updated 15 days before I captured it."
          },
          {
            "x": 20,
            "y": 70,
            "note": "“Developing story.” Nobody has named the outbreak yet."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1200",
        "date": "2026-09-30",
        "image": "images/IMG_1200.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: News 12 Westchester. Headline: Norovirus confirmed as cause of outbreak that sickened 60 after Orange County emergency drill",
        "record": {
          "source": "News 12 Westchester",
          "format": "Apple News article",
          "byline": "Blaise Gomez",
          "published": "Sep 24, 2026",
          "captured": "2026-09-30 18:53"
        },
        "role": "revises",
        "marks": [
          {
            "x": 35,
            "y": 62,
            "note": "Norovirus, confirmed. Now the cause has a name."
          },
          {
            "x": 40,
            "y": 81,
            "note": "It sickened 60 people. The “possible” outbreak is a count now."
          },
          {
            "x": 20,
            "y": 88,
            "note": "The drill was Sept. 9, at the county's Emergency Management facility."
          }
        ],
        "change": "Point of change: “possible mass food poisoning” becomes a confirmed norovirus outbreak. Sixty people got sick, and the drill's date is named."
      }
    ]
  },
  {
    "id": "c11",
    "title": "Mayim Bialik and GLP-1, one article",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "INFERENCE: same outlet, writer and story. Confirm by opening the article.",
    "items": [
      {
        "id": "IMG_0821",
        "date": "2026-09-13",
        "image": "images/IMG_0821.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Entertainment Weekly. Headline: Mayim Bialik says she had 'nightmare' symptoms after GLP-1 injection",
        "record": {
          "source": "Entertainment Weekly",
          "format": "Apple News article",
          "byline": "Mekishana Pierre",
          "published": "Sep 10, 2026 (updated)",
          "captured": "2026-09-13 17:50"
        },
        "role": "start",
        "marks": [
          {
            "x": 40,
            "y": 33,
            "note": "“Nightmare” and “explosive” diarrhea are both in the headline."
          },
          {
            "x": 30,
            "y": 54,
            "note": "It was updated on September 10, 2026."
          },
          {
            "x": 50,
            "y": 70,
            "note": "The story is about a celebrity, not a patient or a doctor."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1608",
        "date": "2026-10-22",
        "image": "images/IMG_1608.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Entertainment Weekly. Headline: Mayim Bialik details her 'nightmare' experience after just one GLP-1 injection",
        "record": {
          "source": "Entertainment Weekly",
          "format": "Apple News article",
          "byline": "Mekishana Pierre",
          "published": "Updated Oct 21, 2026",
          "captured": "2026-10-22 10:56"
        },
        "role": "revises",
        "marks": [
          {
            "x": 40,
            "y": 30,
            "note": "“Nightmare” stays. “Explosive” is gone, and “just one GLP-1 injection” is new."
          },
          {
            "x": 25,
            "y": 51,
            "note": "It was updated October 21, 2026. The date moved. The story didn't."
          },
          {
            "x": 50,
            "y": 88,
            "note": "The photo is from the 2025 Venice festival, not this week."
          }
        ],
        "change": "Point of change: the headline drops “explosive” and adds “just one injection.” It's the same story, updated six weeks later."
      }
    ]
  },
  {
    "id": "c12",
    "title": "New York's first measles death in 30 years",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "New York's measles outbreak, from an emergency declaration to its first death. Three tellers across five weeks.",
    "items": [
      {
        "id": "IMG_1467",
        "date": "2026-10-13",
        "image": "images/IMG_1467.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Guardian. Headline: New York governor declares state of emergency after spike in measles cases",
        "record": {
          "source": "The Guardian",
          "format": "Web article (theguardian.com)",
          "byline": "Adam Gabbatt",
          "published": "Tue 6 Oct 2026, 09:17 EDT",
          "captured": "2026-10-13 20:55"
        },
        "role": "start",
        "marks": [
          {
            "x": 50,
            "y": 66,
            "note": "A state of emergency after a spike in cases. Nobody has died yet."
          },
          {
            "x": 50,
            "y": 79,
            "note": "Here, the deadly outbreak is still Pennsylvania's. New York's cases are just “up.”"
          },
          {
            "x": 30,
            "y": 91,
            "note": "It was published Oct. 6. It took a week to reach me."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1756",
        "date": "2026-11-03",
        "image": "images/IMG_1756.jpg",
        "w": 720,
        "h": 1390,
        "alt": "Screenshot: Thehealthsite.com. Headline: Measles claims child's life in New York, first such death in 30 years",
        "record": {
          "source": "Thehealthsite.com",
          "format": "Facebook post",
          "byline": "not visible",
          "published": "Nov 3, 2026, posted 18 hours before capture",
          "captured": "2026-11-03 18:30"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 13,
            "note": "Lewis County, and 15 cases this year. Now there's a place and a number."
          },
          {
            "x": 50,
            "y": 23,
            "note": "It ends on MMR vaccination. After the news, it tells you what you can do."
          },
          {
            "x": 45,
            "y": 82,
            "note": "The graphic says “first such death in 30 years.” Everything else in the post leans on that line, but the headline starts with a child."
          }
        ],
        "change": "Point of change: the emergency becomes a loss. A child has died. Lewis County is named for the first time, and the post ends with a message about MMR vaccination."
      },
      {
        "id": "IMG_1827",
        "date": "2026-11-08",
        "image": "images/IMG_1827.jpg",
        "w": 720,
        "h": 1155,
        "alt": "Screenshot: Hudson Valley Post. Headline: New York Confirms First Measles Death in 30+ Years Amid Statewide Outbreak",
        "record": {
          "source": "Hudson Valley Post",
          "format": "Facebook post",
          "byline": "not visible",
          "published": "Nov 8, 2026, posted 3 hours before capture",
          "captured": "2026-11-08 10:59"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 11.5,
            "note": "“First measles death in more than three decades.” It's the same claim, told by someone new."
          },
          {
            "x": 60,
            "y": 31,
            "note": "The map shows all of New York in one color. You can't find Lewis County in it."
          },
          {
            "x": 50,
            "y": 79,
            "note": "“Confirms” and “statewide outbreak” are new words. The first post didn't use either one."
          }
        ],
        "change": "Point of change: the child from Lewis County becomes “New York,” and the story moves from one county's cases to a statewide outbreak. The MMR message, the county and the 15 cases aren't in the visible text of this post."
      }
    ]
  },
  {
    "id": "c13",
    "title": "Medscape's long-ignored syndrome",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "INFERENCE: same article. The headline matches word for word. Confirm by opening the post's link.",
    "items": [
      {
        "id": "IMG_1706",
        "date": "2026-10-29",
        "image": "images/IMG_1706.jpg",
        "w": 720,
        "h": 1360,
        "alt": "Screenshot: Medscape. Headline: A Long-Ignored Syndrome Is Drawing Unprecedented Attention",
        "record": {
          "source": "Medscape",
          "format": "Web article (medscape.com)",
          "byline": "Laurie Tarkan",
          "published": "Oct 29, 2026",
          "captured": "2026-10-29 21:47"
        },
        "role": "start",
        "marks": [
          {
            "x": 40,
            "y": 18,
            "note": "“A Long-Ignored Syndrome.” The headline never says which one."
          },
          {
            "x": 30,
            "y": 36,
            "note": "Oct. 29, 2026. I captured it the same day."
          },
          {
            "x": 50,
            "y": 60,
            "note": "It opens on one 19-year-old college student and her heart rate. She's the way in."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0003",
        "date": "2026-11-09",
        "image": "images/IMG_0003.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Medscape. Headline: As emerging evidence links POTS to autoimmunity, treatments are shifting toward drugs that target the root cause",
        "record": {
          "source": "Medscape",
          "format": "Facebook post",
          "byline": "not visible",
          "published": "posted 11 hours before capture",
          "captured": "2026-11-09"
        },
        "redaction": "Covered the top strip, which shows blurred remnants of the previous screen.",
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 15,
            "note": "POTS is named in the first words, and tied to autoimmunity."
          },
          {
            "x": 50,
            "y": 29,
            "note": "“Most experts agree COVID triggered the rise.” Then, “some say greater awareness.”"
          },
          {
            "x": 50,
            "y": 95,
            "note": "The graphic repeats the Oct. 29 headline, cut off at the edge."
          }
        ],
        "change": "Point of change: the headline that held back the name becomes a post that leads with it. The student is gone, and a new angle takes her place: drugs that target the root cause. The reason for the rise is hedged. It's COVID, or it's greater awareness."
      }
    ]
  },
  {
    "id": "c14",
    "title": "GLP-1 drugs and sudden vision loss",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "The same risk, seven weeks apart: first as a lawsuit, then as an FDA label change.",
    "items": [
      {
        "id": "IMG_1071",
        "date": "2026-09-25",
        "image": "images/IMG_1071.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Wall Street Journal. Headline: Patients Sue GLP-1 Drugmakers Over Risk of Sudden Vision Loss",
        "record": {
          "source": "The Wall Street Journal",
          "format": "Apple News article",
          "byline": "Alex Janin",
          "published": "Sep 18, 2026, 8:00 pm EDT",
          "captured": "2026-09-25 02:17"
        },
        "role": "start",
        "marks": [
          {
            "x": 45,
            "y": 33,
            "note": "Sudden vision loss, told through patients suing the drugmakers."
          },
          {
            "x": 45,
            "y": 42,
            "note": "“On warning labels outside of U.S.” The risk already has a name somewhere else."
          },
          {
            "x": 30,
            "y": 85,
            "note": "Sept. 18, 2026. I captured it a week later."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0017",
        "date": "2026-11-10",
        "image": "images/IMG_0017.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Citizen. Headline: FDA Eye Warning for GLP-1s; Risk Rare",
        "record": {
          "source": "Citizen",
          "format": "Citizen app alert",
          "byline": "not visible",
          "published": "Reported 4 hours before capture",
          "captured": "2026-11-10"
        },
        "role": "revises",
        "marks": [
          {
            "x": 45,
            "y": 39,
            "note": "“Risk Rare.” The FDA is telling it now, and the headline is reassuring."
          },
          {
            "x": 40,
            "y": 42,
            "note": "Four hours old, with 2.7 million notifications. It reached me as a push."
          },
          {
            "x": 45,
            "y": 77,
            "note": "“2 to 3 extra cases per 100,000 users a year.” And then, “This is not a recall.”"
          }
        ],
        "change": "Point of change: a lawsuit story about a risk on labels abroad becomes an FDA warning on all GLP-1 labels. “Recall” only shows up to be ruled out, and the number arrives as reassurance."
      }
    ]
  },
  {
    "id": "c15",
    "title": "Measles, the national count",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "Two days apart, two different counts. Deaths first, then cases.",
    "items": [
      {
        "id": "IMG_1833",
        "date": "2026-11-08",
        "image": "images/IMG_1833.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CNN. Headline: Wisconsin infant is US' third measles-related death this week",
        "record": {
          "source": "CNN",
          "format": "Apple News article",
          "byline": "Jen Christensen",
          "published": "Updated Nov 5, 2026, 7:28 pm EST",
          "captured": "2026-11-08"
        },
        "role": "start",
        "marks": [
          {
            "x": 50,
            "y": 20,
            "note": "The headline is about a baby in Wisconsin, but it leads with the count: the third measles-related death this week."
          },
          {
            "x": 45,
            "y": 65,
            "note": "The caption puts it at eight deaths so far in 2026, across the states."
          },
          {
            "x": 50,
            "y": 84,
            "note": "It's Wisconsin's first in more than 35 years, and the country's third this week."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_1838",
        "date": "2026-11-08",
        "image": "images/IMG_1838.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Washington Post. Headline: The CDC has recorded more than 5,000 measles cases this year",
        "record": {
          "source": "The Washington Post",
          "format": "Apple News article",
          "byline": "Dhruti Shah",
          "published": "Nov 7, 2026, 10:30 am",
          "captured": "2026-11-08"
        },
        "role": "revises",
        "marks": [
          {
            "x": 50,
            "y": 31,
            "note": "It's cases now, not deaths. More than 5,000 this year."
          },
          {
            "x": 50,
            "y": 40,
            "note": "“Highest in 35 years,” in 45 states and D.C."
          },
          {
            "x": 40,
            "y": 82,
            "note": "The photo is from a vaccine clinic in Pennsylvania last month. The number covers the whole country. The picture is one clinic."
          }
        ],
        "change": "Point of change: two days later, the story is a count of cases, also the highest in 35 years. It switches from deaths to cases, and the deaths drop out of the frame."
      }
    ]
  },
  {
    "id": "c16",
    "title": "Measles elimination status",
    "relationship": "revised",
    "divergencePoint": null,
    "note": "I'm linking these through rising coverage, not a single fact. A story offering advice to families mentions the outbreak in passing. About two weeks later, the country loses its status. That same day, a doctor posts that babies are being born with measles.",
    "items": [
      {
        "id": "IMG_1834",
        "date": "2026-11-08",
        "image": "images/IMG_1834.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: CNN. Headline: Expecting a new grandchild? Here's why you may need to see your doctor first",
        "record": {
          "source": "CNN",
          "format": "CNN app article",
          "byline": "Jacqueline Howard",
          "published": "Nov 4, 2026, 5:00 am EST",
          "captured": "2026-11-08 15:35"
        },
        "role": "start",
        "marks": [
          {
            "x": 45,
            "y": 16.5,
            "note": "I wouldn't know this connects to measles from the headline about grandparents and a doctor's visit."
          },
          {
            "x": 45,
            "y": 66.5,
            "note": "The caption gives me the reason for the visit: certain vaccines are recommended for grandparents who'll be around a newborn."
          },
          {
            "x": 68,
            "y": 94,
            "note": "I only reach measles below, half hidden under the tab bar: “Its worst measles outbreak in decades.” The outbreak is background here."
          }
        ],
        "change": null
      },
      {
        "id": "IMG_0088",
        "date": "2026-11-17",
        "image": "images/IMG_0088.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: ABC News. Headline: US officially loses measles elimination status, PAHO says",
        "record": {
          "source": "ABC News",
          "format": "Apple News article",
          "byline": "Youri Benadjaoud",
          "published": "Nov 17, 2026, 11:17 am EST",
          "captured": "2026-11-17 11:50"
        },
        "role": "revises",
        "marks": [
          {
            "x": 35,
            "y": 55,
            "note": "The video caption's “will soon lose” leaves me reading the U.S. status change as something still ahead."
          },
          {
            "x": 50,
            "y": 66,
            "note": "The headline's “officially loses” tells me it's happened. I'm seeing two different tenses on the same screen."
          },
          {
            "x": 45,
            "y": 77,
            "note": "“First declared in the United States in 2000.” I read that as 26 years of holding this status."
          }
        ],
        "change": "Point of change: the outbreak moves from background to headline. The country has lost its measles elimination status, according to PAHO. It went up at 11:17 am, and I saw it 33 minutes later."
      },
      {
        "id": "IMG_0092b",
        "date": "2026-11-17",
        "image": "images/IMG_0092b.jpg",
        "w": 720,
        "h": 1157,
        "alt": "Screenshot: Zachary Rubin, MD. Headline: Babies are now being born with measles in America",
        "record": {
          "source": "Zachary Rubin, MD",
          "format": "Facebook post (video)",
          "byline": "Zachary Rubin, MD (verified)",
          "published": "posted 9 hours before capture",
          "captured": "2026-11-17 21:08"
        },
        "role": "revises",
        "marks": [
          {
            "x": 30,
            "y": 4,
            "note": "I'm now reading a doctor's account on his own page, with a check mark beside his name."
          },
          {
            "x": 50,
            "y": 22,
            "note": "“Babies are now being born with measles in America.” I'm given no location or number."
          },
          {
            "x": 50,
            "y": 84.5,
            "note": "“Preventable disease.” I read his framing as emphasizing that this could have been avoided."
          }
        ],
        "change": "Point of change: on the same day the status changes, the focus narrows from the whole country to newborns. I'm moving from an agency's announcement to one doctor's warning, with no place or number given."
      }
    ]
  }
];

const sequences = [
  {
    "id": "s01",
    "items": [
      {
        "id": "IMG_0823",
        "date": "2026-09-13",
        "image": "images/IMG_0823.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: HuffPost (Wellness). Headline: The Newest Covid Shot Is Here. Doctors Suggest The Best Time To Get It For The Most Protection",
        "record": {
          "source": "HuffPost (Wellness)",
          "format": "Apple News article",
          "byline": "Jillian Wilson",
          "published": "09/13/2026, 7:00 am EDT",
          "captured": "2026-09-13 17:51"
        }
      },
      {
        "id": "IMG_0833",
        "date": "2026-09-14",
        "image": "images/IMG_0833.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: STAT. Headline: Kennedy to deliver keynote for anti-vaccine group he once led",
        "record": {
          "source": "STAT",
          "format": "Apple News article",
          "byline": "Isabella Cueto",
          "published": "Sep 14, 2026",
          "captured": "2026-09-14 16:49"
        }
      }
    ]
  }
];

const grids = [
  {
    "id": "g01",
    "title": "No threat claim",
    "caption": "Five captures that don't meet my own Capture Rule. None of them says anyone else is at risk. They came through the same feed as the outbreak coverage, and that's the only reason they're here. I'm keeping them as contrast, not as data.",
    "items": [
      {
        "id": "IMG_0529",
        "date": "2026-08-26",
        "image": "images/IMG_0529.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Women's Health. Headline: Here's Exactly How to Prepare and Drink Tea for Maximum Health Benefits",
        "record": {
          "source": "Women's Health",
          "format": "Apple News article",
          "byline": "Korin Miller",
          "published": "not visible",
          "captured": "2026-08-26 14:01"
        }
      },
      {
        "id": "IMG_0553",
        "date": "2026-08-28",
        "image": "images/IMG_0553.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Real Simple. Headline: 5 Signs You're in Survival Mode, Even If Your Life Looks Fine on the Outside",
        "record": {
          "source": "Real Simple",
          "format": "Apple News article",
          "byline": "Lauren Barnhill",
          "published": "Aug 27, 2026",
          "captured": "2026-08-28 15:59"
        }
      },
      {
        "id": "IMG_0576",
        "date": "2026-08-30",
        "image": "images/IMG_0576.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Real Simple. Headline: 8 Subtle Signs You're Not Washing Your Hair Enough, According to Dermatologists",
        "record": {
          "source": "Real Simple",
          "format": "Apple News article",
          "byline": "Wendy Rose Gould",
          "published": "Aug 30, 2026 (updated)",
          "captured": "2026-08-30 12:21"
        }
      },
      {
        "id": "IMG_0577",
        "date": "2026-08-30",
        "image": "images/IMG_0577.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Prevention. Headline: The Science Behind Chronic Pain, and How to Finally Get Relief",
        "record": {
          "source": "Prevention",
          "format": "Apple News article",
          "byline": "Marisa Cohen",
          "published": "not visible",
          "captured": "2026-08-30 12:22"
        }
      },
      {
        "id": "IMG_1836",
        "date": "2026-11-08",
        "image": "images/IMG_1836.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Washington Post. Headline: New estrogen research may change how scientists think about women's aging brains",
        "record": {
          "source": "The Washington Post",
          "format": "Apple News article",
          "byline": "byline not visible",
          "published": "Nov 5, 2026, 5:00 am",
          "captured": "2026-11-08"
        }
      }
    ]
  },
  {
    "id": "g02",
    "title": "One patient carries the headline",
    "caption": "Four captures where one person's scare carries the headline. Three are from Newsweek, and two of those are by the same writer on the same day. None connects to another version of its underlying fact, so each stays isolated. Together they show a format the feed keeps serving: the thing that almost went unnoticed.",
    "items": [
      {
        "id": "IMG_0531",
        "date": "2026-08-26",
        "image": "images/IMG_0531.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: USA Today. Headline: Busy Philipps found a rare tumor thanks to this full-body scan. Do you need one?",
        "record": {
          "source": "USA Today",
          "format": "Apple News article",
          "byline": "David Oliver",
          "published": "Aug 26, 2026, 11:00 am EDT",
          "captured": "2026-08-26 14:04"
        }
      },
      {
        "id": "IMG_0581",
        "date": "2026-08-30",
        "image": "images/IMG_0581.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Newsweek. Headline: Woman almost skipped routine medical appointment, then doctor sees something",
        "record": {
          "source": "Newsweek",
          "format": "Apple News article",
          "byline": "Rachael O'Connor",
          "published": "Aug 28, 2026",
          "captured": "2026-08-30 12:24"
        }
      },
      {
        "id": "IMG_0584",
        "date": "2026-08-30",
        "image": "images/IMG_0584.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Newsweek. Headline: Mom Cares for Sick Toddler, Then Horrifying Symptoms Begin",
        "record": {
          "source": "Newsweek",
          "format": "Apple News article",
          "byline": "Rachael O'Connor",
          "published": "Aug 28, 2026",
          "captured": "2026-08-30 12:25"
        }
      },
      {
        "id": "IMG_1092",
        "date": "2026-09-25",
        "image": "images/IMG_1092.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Newsweek. Headline: An 18-year-old's parents thought her symptoms were \"for attention\", then came an MRI",
        "record": {
          "source": "Newsweek",
          "format": "Apple News article, first person",
          "byline": "byline hidden behind the app bar",
          "published": "not visible",
          "captured": "2026-09-25 18:03"
        }
      }
    ]
  },
  {
    "id": "g03",
    "title": "One drug class, two tellers",
    "caption": "Two captures about GLP-1 drugs, and they don't share one fact. A pharmacy's injections are recalled nationwide. An opinion column calls the side effects revolutionary. The drug class is the only thread, so each stays isolated. Together they tell the product as recall and promise.",
    "items": [
      {
        "id": "IMG_1607",
        "date": "2026-10-22",
        "image": "images/IMG_1607.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: lohud (Journal News). Headline: GLP-1 injections recalled across the US. What to know",
        "record": {
          "source": "lohud (Journal News)",
          "format": "Apple News article",
          "byline": "Victoria E. Freile",
          "published": "Oct 22, 2026, 5:41 am EDT",
          "captured": "2026-10-22 10:56"
        }
      },
      {
        "id": "IMG_1486",
        "date": "2026-10-15",
        "image": "images/IMG_1486.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: The Washington Post. Headline: 'Revolutionary': GLP-1s' most interesting side effects",
        "record": {
          "source": "The Washington Post",
          "format": "Apple News article, opinion",
          "byline": "byline partly hidden",
          "published": "Oct 15, 2026, 7:15 am",
          "captured": "2026-10-15 12:25"
        }
      }
    ]
  },
  {
    "id": "g04",
    "title": "The warning-sign format",
    "caption": "Same outlet and template, weeks apart. Each promises a sign in your own body you might be missing. None is tied to an event, so none can chain. They're together because the format is the message.",
    "items": [
      {
        "id": "IMG_0552",
        "date": "2026-08-28",
        "image": "images/IMG_0552.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Gathered. Headline: The deadly signs in your hands you should never ignore",
        "record": {
          "source": "Gathered",
          "format": "Apple News article",
          "byline": "Gail Shortland",
          "published": "not visible",
          "captured": "2026-08-28 15:56"
        }
      },
      {
        "id": "IMG_1072",
        "date": "2026-09-25",
        "image": "images/IMG_1072.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Gathered. Headline: The strange symptom that can be an early warning sign of cancer",
        "record": {
          "source": "Gathered",
          "format": "Apple News article",
          "byline": "Gail Shortland",
          "published": "not visible",
          "captured": "2026-09-25 02:18"
        }
      },
      {
        "id": "IMG_1488",
        "date": "2026-10-15",
        "image": "images/IMG_1488.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Gathered. Headline: The deadly warning signs of pancreatic cancer you shouldn't ignore",
        "record": {
          "source": "Gathered",
          "format": "Apple News article",
          "byline": "not visible",
          "published": "not visible",
          "captured": "2026-10-15 12:26"
        }
      }
    ]
  },
  {
    "id": "g05",
    "title": "The vaccine map",
    "caption": "Three captures that measure vaccination and measles by place: a state ranking built by a personal finance site, New York children falling behind on routine shots, and New York measles cases climbing since July. They share a subject, not a fact, so none of them chains. Together they're the ground under the Pennsylvania chain, closer to home.",
    "items": [
      {
        "id": "IMG_0829",
        "date": "2026-09-14",
        "image": "images/IMG_0829.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Business Insider. Headline: The 10 states that vaccinate the most, and the 10 that vaccinate the least",
        "record": {
          "source": "Business Insider",
          "format": "Apple News article",
          "byline": "Tristin Hoffman",
          "published": "Sep 14, 2026, 5:54 pm GMT (updated)",
          "captured": "2026-09-14 16:46"
        }
      },
      {
        "id": "IMG_1152",
        "date": "2026-09-29",
        "image": "images/IMG_1152.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Times Union. Headline: Why more New York children are falling behind on childhood vaccinations",
        "record": {
          "source": "Times Union",
          "format": "Apple News article",
          "byline": "Julie Zhu",
          "published": "Sep 29, 2026 (updated)",
          "captured": "2026-09-29 10:47"
        }
      },
      {
        "id": "IMG_1154",
        "date": "2026-09-29",
        "image": "images/IMG_1154.jpg",
        "w": 720,
        "h": 1565,
        "alt": "Screenshot: Times Union. Headline: Measles cases in New York have climbed since July, outpacing 2025",
        "record": {
          "source": "Times Union",
          "format": "Apple News article",
          "byline": "Dan Clark",
          "published": "Sep 17, 2026 (updated)",
          "captured": "2026-09-29 10:49"
        }
      }
    ]
  }
];

const crops = [
  {
    "id": "IMG_0583",
    "date": "2026-08-30",
    "image": "images/IMG_0583.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Newsweek. Headline: Just two injections could reverse Alzheimer's, not just slow it",
    "record": {
      "source": "Newsweek",
      "format": "Apple News article",
      "byline": "Thomas Westerholm",
      "published": "Aug 28, 2026",
      "captured": "2026-08-30 12:25"
    },
    "boxes": [
      {
        "x0": 3,
        "y0": 83,
        "x1": 97,
        "y1": 92.5,
        "label": "Body copy",
        "detail": "images/IMG_0583-detail1.jpg"
      }
    ],
    "annotation": "The mice are in the body copy. The headline leaves them out."
  },
  {
    "id": "IMG_0551",
    "date": "2026-08-28",
    "image": "images/IMG_0551.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Facebook page \"Democrats\". Headline: 30,000 pounds of imported beef recalled as USDA warns of \"death\"",
    "record": {
      "source": "Facebook page \"Democrats\"",
      "format": "Facebook post with graphic",
      "byline": "page post",
      "published": "23h before capture",
      "captured": "2026-08-28 11:15"
    },
    "redaction": "Covered the unrelated posts from other pages below the one I captured.",
    "boxes": [
      {
        "x0": 2,
        "y0": 12.4,
        "x1": 98,
        "y1": 17.2,
        "label": "Post text",
        "detail": "images/IMG_0551-detail1.jpg"
      },
      {
        "x0": 6,
        "y0": 66.9,
        "x1": 94,
        "y1": 72.3,
        "label": "Graphic",
        "detail": "images/IMG_0551-detail2.jpg"
      }
    ],
    "annotation": "The post text says “serious adverse health consequ…” and cuts off. The graphic says “death,” in quotation marks, next to a portrait. A political page is the teller here, not the agency.",
    "watch": "Contested candidate. The agency's own recall notice would complete a chain."
  },
  {
    "id": "IMG_0696",
    "date": "2026-09-04",
    "image": "images/IMG_0696.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: People. Headline: 6-Year-Old Boy 'Most Likely' Dies from Rare 19th Century Disease Caused by Lack of Vitamin C",
    "record": {
      "source": "People",
      "format": "Apple News article",
      "byline": "Gina Kalsi",
      "published": "Sep 3, 2026",
      "captured": "2026-09-04 16:12"
    },
    "boxes": [
      {
        "x0": 4,
        "y0": 46.5,
        "x1": 96,
        "y1": 54.6,
        "label": "The death",
        "detail": "images/IMG_0696-detail1.jpg"
      },
      {
        "x0": 4,
        "y0": 58.6,
        "x1": 60,
        "y1": 61.6,
        "label": "Published",
        "detail": "images/IMG_0696-detail2.jpg"
      }
    ],
    "annotation": "He was six, and he died in August 2024. This ran in September 2026. The two years in between are the part I didn't get."
  },
  {
    "id": "IMG_1093",
    "date": "2026-09-25",
    "image": "images/IMG_1093.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Newsweek. Headline: A deadly brain cancer may have a hidden weakness. Scientists just found it",
    "record": {
      "source": "Newsweek",
      "format": "Apple News article",
      "byline": "Melissa Fleur Afshar",
      "published": "Aug 3, 2026",
      "captured": "2026-09-25 18:03"
    },
    "boxes": [
      {
        "x0": 4,
        "y0": 36.6,
        "x1": 60,
        "y1": 41.2,
        "label": "Headline",
        "detail": "images/IMG_1093-detail1.jpg"
      },
      {
        "x0": 28,
        "y0": 82.6,
        "x1": 72,
        "y1": 85.8,
        "label": "Published",
        "detail": "images/IMG_1093-detail2.jpg"
      }
    ],
    "annotation": "“Just found it.” Published almost eight weeks before it reached me."
  },
  {
    "id": "IMG_0004",
    "date": "2026-11-09",
    "image": "images/IMG_0004.jpg",
    "w": 720,
    "h": 1240,
    "alt": "Screenshot: The Scientific Report. Headline: Infant bleeding episodes jump in the United States as parents refuse vitamin K shots at birth",
    "record": {
      "source": "The Scientific Report",
      "format": "Facebook post",
      "byline": "not visible",
      "published": "posted 1 day before capture",
      "captured": "2026-11-09"
    },
    "redaction": "Covered the top strip, which shows blurred remnants of the previous post's reaction buttons.",
    "boxes": [
      {
        "x0": 2,
        "y0": 16.4,
        "x1": 98,
        "y1": 19.4,
        "label": "Post text",
        "detail": "images/IMG_0004-detail1.jpg"
      },
      {
        "x0": 4,
        "y0": 73.5,
        "x1": 96,
        "y1": 85.7,
        "label": "Graphic",
        "detail": "images/IMG_0004-detail2.jpg"
      }
    ],
    "annotation": "The post text cuts off at “a problem medicine solv…” and the graphic blames parents who refuse the shot. Neither names a study.",
    "watch": "Studies exist (see Gaps). The post doesn't cite them."
  }
];

const isolatedCaptures = [
  {
    "id": "IMG_0569",
    "date": "2026-08-30",
    "image": "images/IMG_0569.jpg",
    "w": 720,
    "h": 1198,
    "alt": "Screenshot: CNN. Headline: Riders suffer life-threatening brain injuries after braving famous Six Flags roller coaster",
    "record": {
      "source": "CNN",
      "format": "Facebook post (CNN Investigates)",
      "byline": "page post",
      "published": "9h before capture",
      "captured": "2026-08-30 10:43"
    },
    "words": {
      "text": "Years of riders hurt, in one post.",
      "x": 5,
      "y": 62
    }
  },
  {
    "id": "IMG_0572",
    "date": "2026-08-30",
    "image": "images/IMG_0572.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Popular Mechanics. Headline: Your Nightmares Might Slowly Be Scaring You to Death, and Sleep Scientists Think They Know Why",
    "record": {
      "source": "Popular Mechanics",
      "format": "Apple News article",
      "byline": "Ashley Stimpson",
      "published": "not visible",
      "captured": "2026-08-30 12:20"
    },
    "words": {
      "text": "The headline hedges. The art doesn't.",
      "x": 5,
      "y": 86
    }
  },
  {
    "id": "IMG_0573",
    "date": "2026-08-30",
    "image": "images/IMG_0573.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Wall Street Journal. Headline: Baby Boomers Are Smoking More Pot. Their Neighbors Are Fuming.",
    "record": {
      "source": "The Wall Street Journal",
      "format": "Apple News article",
      "byline": "Ellen Gamerman",
      "published": "Aug 24, 2026 (updated)",
      "captured": "2026-08-30 12:20"
    },
    "words": {
      "text": "The health angle is in the photo caption.",
      "x": 5,
      "y": 71
    },
    "watch": "Boundary. Health-adjacent at best."
  },
  {
    "id": "IMG_0574",
    "date": "2026-08-30",
    "image": "images/IMG_0574.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: CBS News / KFF Health News. Headline: Trump puts autistic kids in the spotlight and cuts agencies built to protect them",
    "record": {
      "source": "CBS News / KFF Health News",
      "format": "Apple News video article",
      "byline": "Claire Sibonney",
      "published": "Aug 24, 2026",
      "captured": "2026-08-30 12:20"
    },
    "words": {
      "text": "A policy cut, told through one child.",
      "x": 5,
      "y": 64
    }
  },
  {
    "id": "IMG_0575",
    "date": "2026-08-30",
    "image": "images/IMG_0575.jpg",
    "w": 720,
    "h": 817,
    "alt": "Screenshot: Popular Mechanics. Headline: 450,000 Americans May Have a Bizarre Meat Allergy. Now the Tick Behind It Is Spreading.",
    "record": {
      "source": "Popular Mechanics",
      "format": "Apple News+ card",
      "byline": "Manasee Wagh",
      "published": "4h ago",
      "captured": "2026-08-30 12:21"
    },
    "words": {
      "text": "A tick story, illustrated with steak.",
      "x": 5,
      "y": 22
    }
  },
  {
    "id": "IMG_0579",
    "date": "2026-08-30",
    "image": "images/IMG_0579.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: PBS News (Associated Press). Headline: Ebola outbreak in Congo spreads to 2 new health zones, bringing total to 60 areas affected",
    "record": {
      "source": "PBS News (Associated Press)",
      "format": "Apple News article",
      "byline": "Associated Press",
      "published": "Aug 28, 2026, 5:16 pm EDT",
      "captured": "2026-08-30 12:24"
    },
    "words": {
      "text": "The photo's from June. The count's from August.",
      "x": 5,
      "y": 20
    }
  },
  {
    "id": "IMG_0580",
    "date": "2026-08-30",
    "image": "images/IMG_0580.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Bloomberg Businessweek. Headline: A Breakthrough Pancreatic Cancer Drug Marks a New Era for Treatment",
    "record": {
      "source": "Bloomberg Businessweek",
      "format": "Apple News article",
      "byline": "Robert Langreth",
      "published": "Aug 26, 2026",
      "captured": "2026-08-30 12:24"
    },
    "words": {
      "text": "A cancer breakthrough, told by a business magazine.",
      "x": 30,
      "y": 62
    }
  },
  {
    "id": "IMG_0585",
    "date": "2026-08-30",
    "image": "images/IMG_0585.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Newsweek. Headline: What you eat before age 2 may affect your health 70 years later",
    "record": {
      "source": "Newsweek",
      "format": "Apple News article",
      "byline": "Daniella Gray",
      "published": "Aug 28, 2026",
      "captured": "2026-08-30 12:26"
    },
    "words": {
      "text": "Seventy years, sold as today's news.",
      "x": 5,
      "y": 42
    }
  },
  {
    "id": "IMG_0588",
    "date": "2026-08-30",
    "image": "images/IMG_0588.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: NBC News, \"The Cost of Denial\". Headline: Patient battles insurance over coverage for tumor removal",
    "record": {
      "source": "NBC News, \"The Cost of Denial\"",
      "format": "Apple News video article",
      "byline": "Anne Thompson (reporting)",
      "published": "Thu, Aug 27",
      "captured": "2026-08-30 12:28"
    },
    "words": {
      "text": "The series title names the system.",
      "x": 5,
      "y": 26
    }
  },
  {
    "id": "IMG_0589",
    "date": "2026-08-30",
    "image": "images/IMG_0589.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Stateline. Headline: More rural hospital closures would mean long drives for pregnant women seeking obstetric care",
    "record": {
      "source": "Stateline",
      "format": "Apple News article",
      "byline": "Shalina Chatlani",
      "published": "Aug 28, 2026",
      "captured": "2026-08-30 12:28"
    },
    "words": {
      "text": "Here, distance is the health outcome.",
      "x": 5,
      "y": 84
    }
  },
  {
    "id": "IMG_0590",
    "date": "2026-08-30",
    "image": "images/IMG_0590.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: NPR. Headline: She told no one about her agony except ChatGPT. What her death reveals about AI risks",
    "record": {
      "source": "NPR",
      "format": "Instagram post",
      "byline": "npr (verified)",
      "published": "not visible",
      "captured": "2026-08-30 14:56"
    },
    "redaction": "Covered a notification banner that slid over the top of the screen.",
    "words": {
      "text": "The only listener was software.",
      "x": 50,
      "y": 31
    }
  },
  {
    "id": "IMG_0693",
    "date": "2026-09-04",
    "image": "images/IMG_0693.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Travel + Leisure. Headline: Cyclosporiasis Cases Are Surging Across 48 States. Here Are the Foods Linked to the 'Explosive Diarrhea' Parasite",
    "record": {
      "source": "Travel + Leisure",
      "format": "Apple News article",
      "byline": "Alison Fox",
      "published": "Sep 2, 2026",
      "captured": "2026-09-04 16:04"
    },
    "words": {
      "text": "An outbreak, delivered by a travel brand.",
      "x": 5,
      "y": 72
    }
  },
  {
    "id": "IMG_0694",
    "date": "2026-09-04",
    "image": "images/IMG_0694.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Wall Street Journal. Headline: Drugmakers Halt Autoimmune Trials After Deaths, Life-Threatening Side Effects",
    "record": {
      "source": "The Wall Street Journal",
      "format": "Apple News article",
      "byline": "Xavier Martinez, Lizzy Lawrence",
      "published": "Sep 4, 2026 (updated)",
      "captured": "2026-09-04 16:05"
    },
    "words": {
      "text": "People died, and the story is the halt.",
      "x": 5,
      "y": 53
    }
  },
  {
    "id": "IMG_0822",
    "date": "2026-09-13",
    "image": "images/IMG_0822.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Popular Mechanics. Headline: 100 Years Ago, Thousands Fell Into a Deep Sleep With No Explanation. Today, It's Still a Mystery.",
    "record": {
      "source": "Popular Mechanics",
      "format": "Apple News article",
      "byline": "Darren Orf",
      "published": "not visible",
      "captured": "2026-09-13 17:51"
    },
    "words": {
      "text": "A century-old mystery, filed under today.",
      "x": 5,
      "y": 78
    }
  },
  {
    "id": "IMG_0831",
    "date": "2026-09-14",
    "image": "images/IMG_0831.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: National Geographic. Headline: Why Do POTS and Long Covid Look So Much Like Autoimmune Disorders?",
    "record": {
      "source": "National Geographic",
      "format": "Apple News article",
      "byline": "Rachel Fairbank",
      "published": "Sep 10, 2026",
      "captured": "2026-09-14 16:48"
    },
    "words": {
      "text": "Research, opened with one doctor's symptoms.",
      "x": 5,
      "y": 92
    }
  },
  {
    "id": "IMG_0832",
    "date": "2026-09-14",
    "image": "images/IMG_0832.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Reuters. Headline: FDA holds public hearing on psychedelic drugs as Trump-driven push gathers pace",
    "record": {
      "source": "Reuters",
      "format": "Apple News article",
      "byline": "Puyaan Singh, Kamal Choudhury",
      "published": "Sep 14, 2026, 4:23 pm UTC",
      "captured": "2026-09-14 16:49"
    },
    "words": {
      "text": "A policy push, summed up in three bullets.",
      "x": 5,
      "y": 34
    }
  },
  {
    "id": "IMG_0857",
    "date": "2026-09-16",
    "image": "images/IMG_0857.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Guardian, via Google. Headline: Ferritin face: the new health scare taking social media by storm",
    "record": {
      "source": "The Guardian, via Google",
      "format": "Google search results, opened from a notification",
      "byline": "The Guardian",
      "published": "3 hours before capture",
      "captured": "2026-09-16 15:46"
    },
    "redaction": "Covered my own account photo.",
    "words": {
      "text": "The trend reached me as a notification.",
      "x": 5,
      "y": 53
    },
    "watch": "Chain candidate. The social posts The Guardian describes weren't captured."
  },
  {
    "id": "IMG_1017",
    "date": "2026-09-22",
    "image": "images/IMG_1017.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: drmaryclaire, resharing USA Today. Headline: Exclusive: FDA warnings persisted as UTIs turned deadly in menopause",
    "record": {
      "source": "drmaryclaire, resharing USA Today",
      "format": "Instagram post",
      "byline": "creator reshare",
      "published": "13h before capture",
      "captured": "2026-09-22 21:15"
    },
    "redaction": "Covered the story row (accounts I follow) and one commenter's name. Neither is a public communicator in this chain.",
    "words": {
      "text": "A newspaper exclusive, relayed by a doctor.",
      "x": 5,
      "y": 83.5
    }
  },
  {
    "id": "IMG_1095",
    "date": "2026-09-25",
    "image": "images/IMG_1095.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: BBC Wildlife. Headline: \"Confusion, hallucinations and seizures can give way to coma and death.\" The 'brain-eating' organism that lurks in warm water around the world",
    "record": {
      "source": "BBC Wildlife",
      "format": "Apple News article (Health)",
      "byline": "Helen Pilcher",
      "published": "Sep 22, 2026",
      "captured": "2026-09-25 18:06"
    },
    "words": {
      "text": "A wildlife magazine files this under Health.",
      "x": 5,
      "y": 76.5
    },
    "watch": "Captured two minutes before the North Carolina amoeba chain. Same organism, not the same case."
  },
  {
    "id": "IMG_1153",
    "date": "2026-09-29",
    "image": "images/IMG_1153.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Times Union (Hudson Valley). Headline: Dutchess County man with autism says neighbors' harassment has left him in crisis",
    "record": {
      "source": "Times Union (Hudson Valley)",
      "format": "Apple News article",
      "byline": "Ben Nandy",
      "published": "Sep 22, 2026 (updated)",
      "captured": "2026-09-29 10:48"
    },
    "words": {
      "text": "His autism leads the headline. His crisis follows.",
      "x": 5,
      "y": 62
    },
    "watch": "Boundary. Health-adjacent at best."
  },
  {
    "id": "IMG_1196",
    "date": "2026-09-30",
    "image": "images/IMG_1196.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Washington Post. Headline: This leg condition that's overlooked in women can raise heart attack, stroke risk",
    "record": {
      "source": "The Washington Post",
      "format": "Apple News article",
      "byline": "Erica Sloan",
      "published": "Sep 30, 2026, 5:00 am",
      "captured": "2026-09-30 18:45"
    },
    "words": {
      "text": "Overlooked in women. Their hearts carry the risk.",
      "x": 5,
      "y": 30
    }
  },
  {
    "id": "IMG_1198",
    "date": "2026-09-30",
    "image": "images/IMG_1198.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: San Francisco Chronicle. Headline: Mumps outbreak at California college grows, free booster clinic planned",
    "record": {
      "source": "San Francisco Chronicle",
      "format": "Apple News article",
      "byline": "Catherine Ho",
      "published": "Updated Sep 30, 2026",
      "captured": "2026-09-30 18:49"
    },
    "words": {
      "text": "Mumps on a campus. A free booster.",
      "x": 5,
      "y": 65
    }
  },
  {
    "id": "IMG_1199",
    "date": "2026-09-30",
    "image": "images/IMG_1199.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: News 12 Westchester. Headline: First mRNA-based flu shot approved in U.S. for adults 50 and older ahead of flu season",
    "record": {
      "source": "News 12 Westchester",
      "format": "Apple News article",
      "byline": "News 12 Staff",
      "published": "Sep 30, 2026",
      "captured": "2026-09-30 18:51"
    },
    "words": {
      "text": "A new choice, if you're 50 or older.",
      "x": 5,
      "y": 40
    }
  },
  {
    "id": "IMG_1489",
    "date": "2026-10-15",
    "image": "images/IMG_1489.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Wall Street Journal. Headline: Big Pharma Is Pouring Billions Into a New Class of 'Protein Degrader' Drugs",
    "record": {
      "source": "The Wall Street Journal",
      "format": "Apple News article",
      "byline": "not visible",
      "published": "not visible",
      "captured": "2026-10-15 12:26"
    },
    "words": {
      "text": "Billions for what couldn't be attacked.",
      "x": 5,
      "y": 30
    }
  },
  {
    "id": "IMG_1605",
    "date": "2026-10-22",
    "image": "images/IMG_1605.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Washington Post. Headline: Researchers have uncovered a likely origin of our allergies",
    "record": {
      "source": "The Washington Post",
      "format": "Apple News article",
      "byline": "Michael Eisenstein",
      "published": "Oct 19, 2026, 5:00 am",
      "captured": "2026-10-22 10:54"
    },
    "words": {
      "text": "Allergies follow a different path.",
      "x": 5,
      "y": 30
    }
  },
  {
    "id": "IMG_1606",
    "date": "2026-10-22",
    "image": "images/IMG_1606.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Vox. Headline: What Christina Applegate's misdiagnosis reveals about MS",
    "record": {
      "source": "Vox",
      "format": "Apple News article",
      "byline": "byline partly hidden",
      "published": "Oct 21, 2026, 3:30 pm EDT",
      "captured": "2026-10-22 10:55"
    },
    "words": {
      "text": "About 15% of MS diagnoses may be wrong.",
      "x": 5,
      "y": 75
    }
  },
  {
    "id": "IMG_1674",
    "date": "2026-10-26",
    "image": "images/IMG_1674.jpg",
    "w": 720,
    "h": 1095,
    "alt": "Screenshot: WECT News. Headline: 2-year-old suffers catastrophic brain injury after exposure to 7-OH",
    "record": {
      "source": "WECT News",
      "format": "Facebook post (link to wect.com)",
      "byline": "not visible",
      "published": "Oct 26, 2026 (from the link), posted 32 minutes before capture",
      "captured": "2026-10-26 16:28"
    },
    "redaction": "Covered the comment box, which shows my own Facebook name and account photo.",
    "words": {
      "text": "A toddler hurt, and 7-OH never explained.",
      "x": 5,
      "y": 12
    }
  },
  {
    "id": "IMG_1707",
    "date": "2026-10-29",
    "image": "images/IMG_1707.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Economist. Headline: ADHD should not be treated as a disorder",
    "record": {
      "source": "The Economist",
      "format": "Facebook ad",
      "byline": "not visible",
      "published": "Ad, no date",
      "captured": "2026-10-29 22:50"
    },
    "redaction": "Covered the comment box, which shows my own Facebook name.",
    "words": {
      "text": "An ad says the science has changed.",
      "x": 5,
      "y": 52
    }
  },
  {
    "id": "IMG_1709",
    "date": "2026-10-30",
    "image": "images/IMG_1709.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Atlantic. Headline: Doctors say a rare kind of measles is on the rise",
    "record": {
      "source": "The Atlantic",
      "format": "Apple News article",
      "byline": "Cecilia Nowell",
      "published": "Oct 30, 2026, 7 am ET",
      "captured": "2026-10-30 12:31"
    },
    "words": {
      "text": "Rare, the headline says. Rising, it also says.",
      "x": 5,
      "y": 66
    },
    "watch": "Chain candidate for c01 (measles, babies). Topic only so far."
  },
  {
    "id": "IMG_1754",
    "date": "2026-11-03",
    "image": "images/IMG_1754.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Washington Post. Headline: A landmark study was flawed. Now my mother is losing her memory.",
    "record": {
      "source": "The Washington Post",
      "format": "Apple News article, opinion",
      "byline": "byline not visible",
      "published": "Nov 3, 2026, 9:54 am",
      "captured": "2026-11-03 15:02"
    },
    "words": {
      "text": "A flawed study, told through one mother.",
      "x": 5,
      "y": 53
    }
  },
  {
    "id": "IMG_1755",
    "date": "2026-11-03",
    "image": "images/IMG_1755.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Entertainment Weekly. Headline: Eric Dane tried to 'shake' off this early ALS symptom before diagnosis",
    "record": {
      "source": "Entertainment Weekly",
      "format": "Apple News article",
      "byline": "Raechal Shewfelt",
      "published": "Updated Oct 29, 2026",
      "captured": "2026-11-03 15:03"
    },
    "words": {
      "text": "The symptom he ignored is the headline.",
      "x": 5,
      "y": 54
    },
    "watch": "Boundary. A celebrity's illness story."
  },
  {
    "id": "IMG_1774",
    "date": "2026-11-04",
    "image": "images/IMG_1774.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: BBC Wildlife. Headline: How much microplastic is actually in our bodies?",
    "record": {
      "source": "BBC Wildlife",
      "format": "Apple News article",
      "byline": "James Fair",
      "published": "Nov 4, 2026",
      "captured": "2026-11-04 13:05"
    },
    "redaction": "Covered an Apple News \"Continue Reading\" banner. It's a different story (the Eric Dane article in IMG_1755) and it slid over this one.",
    "words": {
      "text": "Filed under environment. Told through organs.",
      "x": 5,
      "y": 70
    }
  },
  {
    "id": "IMG_1835",
    "date": "2026-11-08",
    "image": "images/IMG_1835.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: NPR. Headline: This woman defied lethal cancer. Can mRNA vaccines make that possible for others?",
    "record": {
      "source": "NPR",
      "format": "Apple News article",
      "byline": "Yuki Noguchi",
      "published": "Nov 2, 2026, 4:31 pm EST",
      "captured": "2026-11-08"
    },
    "words": {
      "text": "A woman's survival carries the question.",
      "x": 5,
      "y": 70
    }
  },
  {
    "id": "IMG_1837",
    "date": "2026-11-08",
    "image": "images/IMG_1837.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: Popular Science. Headline: PFAS are toxic and they're everywhere. Here's how to stay away from them.",
    "record": {
      "source": "Popular Science",
      "format": "Apple News article",
      "byline": "Sofia Quaglia",
      "published": "not visible",
      "captured": "2026-11-08"
    },
    "words": {
      "text": "A threat for everyone. Homework for you.",
      "x": 5,
      "y": 52
    }
  }
];

const outOfScope = [
  {
    "id": "IMG_0813",
    "date": "2026-09-12",
    "image": "images/IMG_0813.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: aaronparnas. Headline: AI CEO worried that AI bot swarms could take over the entire internet in 6-12 months",
    "record": {
      "source": "aaronparnas",
      "format": "Instagram Reel",
      "byline": "creator",
      "published": "not visible",
      "captured": "2026-09-12 15:40"
    },
    "caption": "Out of scope. Not a health story. Kept on file because the urgency language, a deadline measured in months, is the same register as the health captures, and I want that comparison available later."
  },
  {
    "id": "IMG_1466",
    "date": "2026-10-13",
    "image": "images/IMG_1466.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Guardian. Headline: Millions of Medicaid recipients to face draconian requirements as of 1 January",
    "record": {
      "source": "The Guardian",
      "format": "Web article (theguardian.com)",
      "byline": "Jessica Glenza",
      "published": "Oct 2026 (date partly cut off)",
      "captured": "2026-10-13 20:54"
    },
    "caption": "Policy news about who keeps coverage. Filed below the line, on purpose."
  },
  {
    "id": "IMG_1704",
    "date": "2026-10-29",
    "image": "images/IMG_1704.jpg",
    "w": 720,
    "h": 1565,
    "alt": "Screenshot: The Atlantic. Headline: The Bones of Children's Mouths Are Being Wrenched Apart",
    "record": {
      "source": "The Atlantic",
      "format": "Web article (theatlantic.com)",
      "byline": "Daniel Engber",
      "published": "Jan 9, 2026",
      "captured": "2026-10-29 19:18"
    },
    "caption": "Dated January, captured in October. A claim about children's mouths, not an outbreak or an event. Filed below the line, on purpose."
  }
];

