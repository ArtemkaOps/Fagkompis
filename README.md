# Fagkompis – AI study buddy for electrician apprentices

*Building AI course project*

**Languages:** English · [Українська](README.uk.md) · [Русский](README.ru.md)

## Summary

Fagkompis is an AI study buddy for electrician apprentices whose first language is Ukrainian or Russian. It explains trade vocabulary in their own language and finds the right paragraph in Norwegian electrical regulations, always with a source.


## Demo

**Try it: [https://artemkaops.github.io/Fagkompis/](https://artemkaops.github.io/Fagkompis/)** – works on a phone or a computer, no account needed.

The prototype is a web page in Ukrainian and Russian with three parts:

* **Glossary.** 312 trade terms from Vg1 *Elektro og datateknologi* and both Vg2 programmes (*Elenergi og ekom*, *Automatisering*), sorted into 15 topics. Each word has a Ukrainian, Russian and English translation, a simple Norwegian explanation and a recorded Norwegian pronunciation.
* **Quiz.** Flashcards with spaced repetition. The learner stars the words they want to practise; progress is saved in the browser.
* **Regulations.** The full text of FEL, FSE and FEK from Lovdata, together with DSB's guidance (*veiledning*) to each paragraph, searchable in Norwegian.

There is also a version that runs inside Claude with a **question tab**: the learner types or dictates a question in Ukrainian or Russian. The language model decides whether it is a theory question (Vg1–Vg2 level, with formulas and an example) or a question about the rules. Answers about the rules are built only from the regulation texts and DSB's guidance, and the Norwegian original is shown under the answer with a link. On the public site this tab only shows the texts, because a language model needs a server and a paid key.

Example questions: *«Что нужно сделать перед работой на отключённой установке?»*, *«Чи може учень сам монтувати електроустановку?»*, *«Как часто нужно проходить курс FSE?»*


## Background

Many people who become electricians in Norway did not grow up speaking Norwegian. In 2012–2014 alone, 2 044 immigrants passed a trade or journeyman's exam as apprentices ([SSB, 2020](https://www.ssb.no/utdanning/artikler-og-publikasjoner/hvordan-gar-det-med-innvandrere-fem-ar-etter-avlagt-fag-svenneprove)). Since 2022, Norway has also received about 105 000 people from Ukraine ([Regjeringen, 2026](https://www.regjeringen.no/no/aktuelt/handtering-av-fordrevne-fra-ukraina/id3174539/)). Many of them speak Ukrainian, Russian or both, and some of them will look for work in skilled trades such as electrical installation. For people in this situation, the hardest part of the apprenticeship is often not the practical work, but the language around it.

Problems Fagkompis tries to solve:

* **Trade vocabulary (fagord).** Words like *jordfeilbryter*, *kursfortegnelse* or *samsvarserklæring* are missing from most everyday dictionaries, and general machine translation often translates them literally or wrongly.
* **The regulations are hard to read.** Low-voltage installations are governed by FEL (*forskrift om elektriske lavspenningsanlegg*). FEL § 10 says that the regulation, its guidance and the standards *together* define the required safety level, and the guidance points to NEK 400 as the way to meet the requirements. To answer one practical question, an apprentice often has to jump between FEL, FSE, FEK, the DSB guidance and NEK 400 – all written in dense, formal Norwegian.
* **Instructors have little time.** A pilot project at the University of Agder found that instructors find supervision especially demanding when the apprentice has Norwegian as a second language, because language work comes on top of the ordinary training ([UiA report](https://www.uia.no/om-uia/senter-og-nettverk/sya/rapporter/rapport-norskopplering-pa-arbeidsplassen.pdf)).
* **The final exam is in Norwegian.** The trade exam (*fagprøve*) includes planning, documentation and explaining your own work to the examiners.

**Why Ukrainian and Russian first:**

* It is a large group of new learners in Norway.
* Many technical terms are similar in the two languages, so one shared glossary can serve both – but each language gets its own correct terms (for example, *jordfeilbryter* is ПЗВ in Ukrainian and УЗО in Russian).
* More languages can be added later with the same method.

**Personal motivation.** I am a second-year student of automation (Vg2 Automatisering) at an upper secondary school in Western Norway, and Norwegian is my second language. I have spent many evenings translating a single paragraph of a regulation word by word, and I know how much time this takes away from learning the actual craft. A tool that explains a term in my own language – but always shows the Norwegian original and where it comes from – would have helped me a lot.

**Why it matters.** In electrical work, misunderstanding a rule is not just an exam problem: it can lead to fire or injury. Better understanding of the rules means safer installations.


## How is it used?

| Who | What they need |
| --- | --- |
| Apprentices (*lærlinger*) and Vg1/Vg2 electrical students | Understand words and rules quickly, prepare for the *fagprøve* |
| Practice candidates (*praksiskandidater*) | The same, often while working full time |
| Instructors (*instruktører*) and teachers | Spend less time translating, see which words are hard for their apprentices |
| Training offices (*opplæringskontor*) | Support many apprentices with different first languages |

Typical situations:

1. **On site.** The apprentice sees an unknown word on a drawing or in a circuit schedule, types it (or takes a photo) on the phone and gets a short explanation in Ukrainian or Russian, a simple Norwegian explanation and an example sentence.
2. **Evening study.** The apprentice asks a question about the regulations in their own language. Fagkompis finds the relevant paragraph, explains it in plain language and links to the official text.
3. **Before the *fagprøve*.** Every word the apprentice has looked up goes into a personal quiz deck, so the tool also helps them *learn* Norwegian instead of replacing it.

Example conversation (the same works in Russian):

```
Apprentice (writes in Ukrainian):
  «Чому всі говорять про NEK 400, якщо правила — це FEL?»
  (Why does everybody talk about NEK 400 if the rules are in FEL?)

Fagkompis (answers in Ukrainian, shown here in English):
  FEL sets the safety requirements. FEL § 10 says that the regulation,
  its guidance and the standards together define the required safety
  level, and the guidance points to NEK 400 as the way to meet them.

  Norwegian original: FEL § 10 «Oppfyllelse av sikkerhetskrav»
  Source: https://lovdata.no/dokument/SF/forskrift/1998-11-06-1060

  NEK 400 itself is not included in Fagkompis.
  Ask your teacher or company for access to the standard.
```

How it works:

```mermaid
flowchart LR
    A["Apprentice asks<br/>(Ukrainian or Russian)"] --> B{"Word or rule?"}
    B -- "Trade word" --> C["Verified glossary<br/>+ NDLA explanations"]
    B -- "Rule" --> D["Search in FEL, FSE, FEK<br/>+ DSB guidance"]
    C --> E["Answer in own language<br/>+ Norwegian original<br/>+ link to source"]
    D --> E
    E --> F["Word saved to<br/>personal quiz deck"]
```


## Data sources and AI methods

### Data

| Source | What it gives | Access |
| --- | --- | --- |
| [Lovdata public data](https://api.lovdata.no/publicData) | Current laws and central regulations (FEL, FSE, FEK) as XML | Free open data |
| DSB guidance to the regulations ([dsb.no](https://www.dsb.no)) | Official explanations of each paragraph | Free online |
| [NDLA – Energi- og styresystemer](https://ndla.no/nb/f/energi--og-styresystemer-el-ele-vg1/dc380caad36d) | Explanations of trade terms, illustrations | Free; each item has its own Creative Commons licence (for example CC BY-NC-SA 4.0), so credit must be given |
| [LEXIN](https://lexin.oslomet.no/) | Dictionaries from Norwegian to many minority languages; OsloMet (NAFO) is also making a [Norwegian–Ukrainian edition](https://www.oslomet.no/om/nyheter/lagar-norsk-ukrainsk-ordbok) | Free to use online; reusing the data needs permission from OsloMet |
| **Fagkompis glossary** (new) | Trade terms in Norwegian, Ukrainian, Russian and English, checked by qualified electricians | Built by this project, shared as CC BY 4.0 |
| NEK 400 | – | **Not used.** The standard is copyrighted and sold by NEK. Fagkompis only refers to section numbers |

Example rows from the glossary:

| Norwegian | Ukrainian | Russian | English | Simple Norwegian |
| --- | --- | --- | --- | --- |
| jordfeilbryter | ПЗВ (пристрій захисного вимкнення) | УЗО (устройство защитного отключения) | residual current device (RCD) | Bryter som slår av strømmen når strøm lekker til jord. |
| overbelastningsvern | захист від перевантаження | защита от перегрузки | overload protection | Vern som slår av når kursen får mer strøm enn den tåler over tid. |
| kursfortegnelse | перелік груп щита | перечень групп щита | circuit schedule | Oversikt over hva hver kurs i sikringsskapet forsyner, og hvilket vern den har. |
| samsvarserklæring | декларація про відповідність | декларация о соответствии | declaration of conformity | Dokument der installatøren bekrefter at anlegget følger kravene. |
| spenningsfri | знеструмлений, без напруги | обесточенный, без напряжения | de-energised | Anlegget er frakoblet, og det er målt at det ikke er spenning. |

### AI methods in the prototype

1. **Grounded answers.** All regulation paragraphs are given to the language model together with the question, with the instruction to answer only from them and to name the paragraphs it used. The page shows only sources that really exist in the data, so an invented paragraph number cannot appear as a source.
2. **Retrieval with a tool.** DSB's guidance (72 sections) is too long to send with every question. The model gets a short index and fetches the full text of the sections it needs through a page function (*tool calling*) before it answers.
3. **Question classification.** The model sorts each question into *rules*, *theory* or *other* and answers in a different way for each.
4. **Speech.** Pronunciation is recorded in advance with the open Norwegian voice *talesyntese* (Språkbanken) and the Piper speech synthesiser; questions can be dictated with speech recognition.
5. **Spaced repetition** (Leitner boxes) in the quiz.

### AI methods in a full version

1. **Search across languages.** Every paragraph of the regulations and every glossary entry is turned into a vector with a multilingual sentence-embedding model. A question in Ukrainian or Russian and a paragraph in Norwegian with the same meaning end up close to each other, so a nearest-neighbour search finds the right paragraph (the same idea as the nearest-neighbour method in the course).
2. **Retrieval-augmented generation (RAG).** A language model writes the answer *only* from the paragraphs that were found, and must cite them. If nothing similar enough is found, Fagkompis says so instead of guessing.
3. **Finding new trade words.** Words that are much more common in NDLA texts and regulations than in ordinary Norwegian text (TF-IDF) are suggested as new glossary entries. A person checks them before they are added.
4. **Translation with human check.** Machine translation makes a first draft of each glossary entry; an electrician or teacher who speaks the language approves it.
5. **Personal quiz.** Spaced repetition decides when to repeat a word. Later, a simple classifier (for example logistic regression) could predict which words a user is about to forget.

A sketch of the answer logic (not production code):

```python
def answer(question, language):  # language: "uk" or "ru"
    hits = search(question, sources=["FEL", "FSE", "FEK", "DSB", "glossary"], top_k=5)

    if not hits or hits[0].similarity < THRESHOLD:
        return translate("I could not find this in the regulations. "
                         "Please ask your instructor.", language)

    reply = language_model(
        question=question,
        context=[hit.text for hit in hits],
        language=language,
        rules=["use only the given context", "always cite the paragraph"],
    )
    return f"{reply}\n\nNorwegian original: {hits[0].text}\nSource: {hits[0].url}"
```


## Challenges

* **Safety.** A wrong answer about electrical work can be dangerous. Fagkompis is a study aid, not a replacement for the instructor, the person with professional responsibility (*faglig ansvarlig*) or the standard. It always shows the source, never says that something "is safe", and refuses when it cannot find an answer.
* **NEK 400 is not freely available.** The most important standard cannot be included. Fagkompis can only explain the regulations and point to NEK 400 section numbers.
* **AI mistakes.** Language models can invent answers, and translations of technical terms can be wrong. That is why answers are limited to retrieved text and every glossary entry is checked by a person. Users should be able to report errors easily.
* **Two languages, two sets of terms.** Ukrainian and Russian technical vocabulary follows different national standards, so translations must be checked separately for each language.
* **Language choice.** The user chooses the language. The tool never assumes that a Ukrainian-speaking user wants Russian, or the other way round.
* **Rules change.** Regulations and guidance are updated. The data must be refreshed automatically, and each answer should show the date of the source.
* **Bokmål and nynorsk.** Many schools in Western Norway use nynorsk, so the tool must understand both.
* **Privacy.** Questions can reveal details about workplaces and customers. Questions should not be stored without consent.
* **Not learning Norwegian.** If the tool only translates, users may stop learning. This is why it always shows the Norwegian original and builds a quiz from the words the user looked up.
* **What it does not solve.** Finding an apprenticeship place, general Norwegian level, or practical skills – those still need people, time and practice.


## What next?

1. **Done:** a glossary of 312 trade words and a working prototype (see [Demo](#demo)).
2. **Check the glossary** with a teacher and electricians who speak Ukrainian or Russian.
3. **Test** the prototype with 5–10 Ukrainian- and Russian-speaking students and apprentices.
4. **More languages.** Add the languages most common among apprentices, plus nynorsk.
5. **Partners.** Training offices, upper secondary schools, NDLA, providers of the introduction programme for refugees (*introduksjonsprogram*), and possibly NEK for licensed access to the standard.

Help I would need: a Python/NLP developer, a teacher of Norwegian as a second language, experienced electricians who speak Ukrainian or Russian to check the glossary, and advice on licences.


## Acknowledgments

* [Elements of AI – Building AI](https://www.elementsofai.com) by the University of Helsinki and MinnaLearn
* [Lovdata](https://lovdata.no) for open access to Norwegian laws and regulations
* [DSB](https://www.dsb.no) for the guidance to the electrical safety regulations
* [NDLA](https://ndla.no) for open learning resources in electrical engineering (content used under each item's Creative Commons licence)
* [LEXIN](https://lexin.oslomet.no/) dictionaries for minority-language speakers, OsloMet
* Statistics Norway (SSB): [Hvordan går det med innvandrere fem år etter avlagt fag-/svenneprøve?](https://www.ssb.no/utdanning/artikler-og-publikasjoner/hvordan-gar-det-med-innvandrere-fem-ar-etter-avlagt-fag-svenneprove), Rapporter 2020/50
* Regjeringen: [Håndtering av fordrevne fra Ukraina](https://www.regjeringen.no/no/aktuelt/handtering-av-fordrevne-fra-ukraina/id3174539/)
* University of Agder: [Norskopplæring på arbeidsplassen](https://www.uia.no/om-uia/senter-og-nettverk/sya/rapporter/rapport-norskopplering-pa-arbeidsplassen.pdf)
* [Språkbanken](https://www.nb.no/sprakbanken/) for the open Norwegian voice *talesyntese*, and the [Piper](https://github.com/rhasspy/piper) speech synthesiser
* My teachers and classmates, who answer my questions about words every day
