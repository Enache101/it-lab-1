# Helper results cover too much of the screen

- **Reported:** 8 December 2026, owner reported that a Scrum result blocked the surrounding page. Mr. PC Doctor's assistant also displayed too many result and web controls at once.
- **Reproduce:** Open Green Helper in IT Lab and ask `Scrum framework`. In Mr Green, ask `Windows storage PDF`. Inspect the space the result takes before expanding anything.
- **Expected:** One clear primary result with a quick way to collapse or dismiss. Additional resources remain accessible when requested.
- **Fix:** IT Lab compact panel now limits itself to 30% of the viewport or 14 rem before expansion. PDF, explanations and practice links sit under More resources. Mr. PC Doctor keeps one result inline, with collapsed local and web resource sections and a Hide results button.
- **Public releases:** [IT Lab 71](https://itlab.florinenache.com/?release=71), source `d2353d6338829da49d9272073a76dbec146c9c00`, deployment `appgdep_6b18031bcd6c8191a3d3df4a528e1dfb`. [Mr. PC Doctor v0.4.8](https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/?release=0.4.8#assistant), source `5856a91369707bd75e6a927d235e118047048044`, deployment `appgdep_6b18030b0e208191b53b377732fb396f`.
- **Live verification:** Desktop Chrome showed one Scrum result within a 224 px panel on a 936 px viewport. More resources expanded and exposed the correct Scrum PDF. In PC Doctor, one local result was shown, web links started collapsed, expanding exposed Google, and Hide results dismissed the card.
- **Pending:** Physical iPhone Safari and Home Screen verification. Test both orientations, larger text, expanding and dismissing results, and the underlying page remaining usable.
