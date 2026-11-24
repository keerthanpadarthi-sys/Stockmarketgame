/*
 * ===== EDIT YOUR QUESTIONS HERE =====
 *
 * title    -> text shown at the top-left of the test (e.g. "Period 2 Exam MCQ")
 * sets     -> a list of question groups. Each group can share one passage
 *             (shown on the left side). Set `passage: null` for questions
 *             that have no passage.
 *
 * Each question:
 *   stem     -> the question text
 *   choices  -> exactly the answer options, in order (A, B, C, D...)
 *   answer   -> the letter of the correct choice ("A", "B", "C", "D")
 *
 * The questions below are PLACEHOLDERS — replace them with your own.
 */
window.TEST = {
  title: "Period 2 Exam MCQ",
  sets: [
    {
      passage: {
        paragraphs: [
          "“The merchants of the coastal towns, having grown wealthy through the carrying trade, began to petition the provincial council for the right to govern their own harbors. They argued that the old customs, set down when the towns were little more than fishing villages, no longer served a people whose ships now reached every port of the known world.",
          "The council, made up chiefly of landholders from the interior, received these petitions with suspicion. Many feared that if the harbors were granted their own magistrates, the revenue from tolls and duties would no longer flow inland, and the authority of the council itself would be diminished.",
          "After several years of dispute, a compromise was reached: the towns might elect their own harbor officials, but a share of all duties collected would continue to be paid to the council, and the council retained the right to approve the election of the chief magistrate.”"
        ],
        source: "Placeholder source, A History of the Coastal Provinces, published 1902"
      },
      questions: [
        {
          stem: "The passage best illustrates which of the following developments?",
          choices: [
            "The growing political influence of a commercial class",
            "The decline of overseas trade in the coastal towns",
            "The expansion of the council’s authority over the harbors",
            "The rejection of all local self-government by the interior"
          ],
          answer: "A"
        },
        {
          stem: "The council’s reaction to the petitions described in the second paragraph was most likely motivated by",
          choices: [
            "a desire to encourage the growth of maritime trade",
            "concern over the loss of revenue and political power",
            "religious objections to the merchants’ activities",
            "pressure from foreign governments to limit the towns’ trade"
          ],
          answer: "B"
        },
        {
          stem: "Which of the following best describes the outcome of the dispute described in the passage?",
          choices: [
            "The towns gained complete independence from the council.",
            "The council abolished the office of harbor magistrate.",
            "Both sides accepted a division of authority and revenue.",
            "The merchants abandoned the coastal towns for the interior."
          ],
          answer: "C"
        }
      ]
    },
    {
      passage: {
        paragraphs: [
          "“In the new mills along the river, the work that had once been done by hand in a hundred cottages was now done beneath one roof. The machines ran from the first light of morning until well after dark, and the families who tended them were paid not by the piece, as before, but by the hour.",
          "Visitors marveled at the quantity of cloth produced, yet some observed that the workers themselves seemed to have gained little. Their wages, though steady, were small, and the long hours left little time for the gardens and small trades by which they had once supplemented their living.”"
        ],
        source: "Placeholder source, Letters from a Traveler, 1834"
      },
      questions: [
        {
          stem: "The changes described in the first paragraph most directly resulted from",
          choices: [
            "the adoption of new agricultural techniques",
            "the shift from cottage industry to factory production",
            "a decline in the demand for manufactured cloth",
            "government restrictions on the use of machinery"
          ],
          answer: "B"
        },
        {
          stem: "The observations in the second paragraph would most likely have been used to support which of the following arguments?",
          choices: [
            "Factory work had improved the leisure time of workers.",
            "Machines should be banned from the textile industry.",
            "The benefits of industrial production were unevenly shared.",
            "Workers preferred to be paid by the piece rather than by the hour."
          ],
          answer: "C"
        }
      ]
    },
    {
      passage: null,
      questions: [
        {
          stem: "Which of the following was a major consequence of the expansion of long-distance trade networks in the period?",
          choices: [
            "The isolation of regional economies from one another",
            "The spread of crops, technologies, and ideas between regions",
            "The end of all forms of coerced labor",
            "The decline of port cities as centers of commerce"
          ],
          answer: "B"
        },
        {
          stem: "A historian studying the effects of new technologies on daily life would find which of the following sources most useful?",
          choices: [
            "A map showing the borders of states in the period",
            "A list of rulers and the dates of their reigns",
            "Diaries and letters written by ordinary workers",
            "A treaty ending a war between two empires"
          ],
          answer: "C"
        }
      ]
    }
  ]
};
