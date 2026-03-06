# Answer---1
getElementById: ekti nirdishto id jukto element ke dhore . id diye dhorte gele jodi oi name e id na thake tahole null return dibe .

getElementsByClass: ekoi class jukto sob gulo element ke dhore.
dhorte gele jodi oi name  e class na thake tahole ekta html collection return dibe.(html collection array er moto dekhte but array na ).

querySelector: jekono valid css selector diye element khoja jay .
match hoa 1st element kei sudhu dhorbe.

querySelectorAll:jekono valid css selector diye element khoja jay .
oi selector diye joto gulo match hoy sob return dibe node list akare  (node list array er moto dekhte but array na ,index diye access kora jay).

# Answer---2
document.createElement('tag name') --eta diye notun element toiri korbo.
content add korbo .innerText/.innerhHtMl diye.
jekono parent element er shathe  toiri kora notun element ke appendChild() bebohar kore jukto kore dibo.

# Answer---3
Event bubbling holo web page e event choriye porar ekti prokriya...jemon 'click' event. dhori ekta button e click event deya holo.tahole sei event ti bud bud er moto uporer dike uthte thake parent ke dhorar jonno.ebhabe upore uthte uthte ekebare document porjonto uthe jay ar etai holo event bubbling.

# Answer---4
Event Delegation holo event handle korar ekti technic. onek gulo child element e alada alada  bhabe addEventListener add korar cheye tader parent ke diye dilei kaj korbe ar etai holo event delegation.
it is useful because ---eta memory bachay ,dynamic element e kaj kore.

# Answer---5
preventDefault(): eti browser er default behavior bondho kore
stopPropagation(): eti ekta event er event bubbling hoa bondho kore.
dui ta method e event control  kore tobe era alada alada jinish.