
import { McqQuestion, SoundQuestion, ReadingPassage } from './types';

export const questionsPart1: McqQuestion[] = [
  { q:"I'm _____ of taking photos. In my free time, I usually go out and take photos of people and things.",
    options:["interested","fond","keen","into"], answer:1,
    translation:"(Tôi thích chụp ảnh.)"},

  { q:"Mai is _____ in history. She often goes to museums to see new exhibits and learn about the past.",
    options:["interesting","fond","interested","about"], answer:2,
    translation:"(Mai quan tâm tới lịch sử.)"},

  { q:"My sister is _____ on cooking. She wants to become a chef in the future.",
    options:["into","at","keen","for"], answer:2,
    translation:"(Chị gái tôi thích nấu ăn.)"},

  { q:"My brother spends lots of time surfing the net, but I'm not _____ it.",
    options:["in","on","into","of"], answer:2,
    translation:"(Anh tôi lướt mạng nhiều, nhưng tôi không thích lắm.)"},

  { q:"I'm not crazy _____ doing DIY. I'm never able to finish any DIY projects I start.",
    options:["to","about","at","among"], answer:1,
    translation:"(Tôi không quá cuồng việc làm đồ DIY.)"},

  { q:"Mark is _______ about sport, and he can play basketball, football, table tennis, and golf.",
    options:["surfs","crazy","doing","fond"], answer:1,
    translation:"(Mark rất thích thể thao.)"},

  { q:"Are you keen ________ gardening or going shopping?",
    options:["on","about","to","in"], answer:0,
    translation:"(Bạn có hứng thú với làm vườn hay đi mua sắm không?)"},

  { q:"Many girls are interested in ________ DIY.",
    options:["cooking","surfs","doing","into"], answer:2,
    translation:"(Nhiều bạn gái quan tâm đến việc làm đồ DIY.)"},

  { q:"My mum and I love ________, so we can spend hours in the kitchen.",
    options:["doing","surfs","cooking","among"], answer:2,
    translation:"(Mẹ và tôi rất thích nấu ăn.)"},

  { q:"Is your grandfather ________ of collecting stamps and coins? - Yes, he is.",
    options:["on","crazy","cooking","fond"], answer:3,
    translation:"(Ông của bạn có thích sưu tập tem và tiền xu chứ? - Có, ông thích.)"},

  { q:"What does your brother do in his free time? - He usually ________ the net.",
    options:["surfs","cooking","about","into"], answer:0,
    translation:"(Anh bạn thường lướt web trong thời gian rảnh.)"},

  { q:"Teenagers need encouragement from their parents, ______ not all parents are willing to encourage their children.",
    options:["for","and","but","so"], answer:2,
    translation:"(Thanh thiếu niên cần sự động viên từ cha mẹ, nhưng không phải tất cả cha mẹ đều sẵn sàng làm điều đó.)"},

  { q:"Many girls worry about their appearance, ______ they often look at themselves in a mirror.",
    options:["but","so","or","for"], answer:1,
    translation:"(Nhiều bạn gái lo lắng về vẻ ngoài, vì vậy họ thường soi gương.)"},

  { q:"Teenagers should learn to mix with their classmates, ______ they can try to get on with their siblings.",
    options:["so","for","or","yet"], answer:0,
    translation:"(Thanh thiếu niên nên học cách hòa đồng với bạn cùng lớp, vì vậy họ có thể hòa hợp với anh chị em.)"},

  { q:"Social media helps teens connect with others; ______, they also cause teens to feel lonely.",
    options:["however","therefore","otherwise","although"], answer:0,
    translation:"(Mạng xã hội giúp các bạn trẻ kết nối; tuy nhiên, chúng cũng khiến họ cảm thấy cô đơn.)"},

  { q:"They spend a lot of time surfing the net; _______________, they have little time to read books.",
    options:["however","therefore","although","otherwise"], answer:1,
    translation:"(Họ dành nhiều thời gian lướt web; do đó, họ ít có thời gian đọc sách.)"},

  { q:"Parents should give teens some freedom, _____ they should also set limits.",
    options:["for","so","but","and"], answer:2,
    translation:"(Cha mẹ nên trao cho con chút tự do, nhưng cũng nên đặt giới hạn.)"},

  { q:"We don't cheat on exams, ______ it is a wrong thing to do.",
    options:["or","for","and","but"], answer:1,
    translation:"(Chúng ta không gian lận trong thi cử, vì đó là điều sai.)"},

  { q:"Lan wants to join the school music club; _____ she can't sing or play any instruments.",
    options:["however","otherwise","therefore","as a result"], answer:0,
    translation:"(Lan muốn tham gia CLB âm nhạc; tuy nhiên cô ấy không biết hát hay chơi nhạc cụ.)"},

  { q:"Schoolwork causes teens a lot of pressure, _____ they also feel pressure from their parents.",
    options:["and","but","or","for"], answer:0,
    translation:"(Học hành gây áp lực cho teen, và họ cũng chịu áp lực từ cha mẹ.)"},

  { q:"She wanted to prepare for the exam; _____ she turned off her mobile phone.",
    options:["however","otherwise","therefore","as a result"], answer:2,
    translation:"(Cô ấy muốn chuẩn bị cho kỳ thi; vì vậy cô tắt điện thoại.)"},

  { q:"I _________ the school website and found pictures of school activities.",
    options:["uploaded","browsed","connected","checked"], answer:1,
    translation:"(Tôi đã duyệt trang web trường và tìm thấy ảnh hoạt động.)"},

  { q:"Our teacher ____ a video of our last meeting in our forum for everyone to see.",
    options:["uploaded","browsed","logs on","checked"], answer:0,
    translation:"(Giáo viên đã tải lên một video buổi họp trước của chúng tôi để mọi người xem.)"},

  { q:"She _____ with some old friends at the English club.",
    options:["checked","browsed","connected","notifications"], answer:2,
    translation:"(Cô ấy đã kết nối với vài người bạn cũ ở câu lạc bộ tiếng Anh.)"},

  { q:"Tom _____ the notifications and saw some new posts.",
    options:["uploaded","browsed","connected","checked"], answer:3,
    translation:"(Tom đã kiểm tra thông báo và thấy vài bài viết mới.)"},

  { q:"Mi often _____ to her Instagram account to chat with her friends.",
    options:["logs on","browsed","website","checked"], answer:0,
    translation:"(Mi thường đăng nhập Instagram để trò chuyện với bạn bè.)"},

  { q:"Mono danced ________ than Mr Buong, my teacher.",
    options:["beautiful","more beautiful","beautifuler","more beautifully"], answer:3,
    translation:"(Mono nhảy đẹp hơn thầy Buông.)"},

  { q:"She felt tired. __________, she had to finish her homework.",
    options:["However","Therefore","So","Although"], answer:0,
    translation:"(Cô ấy cảm thấy mệt. Tuy nhiên, cô vẫn phải hoàn thành bài tập.)"},

  { q:"If the weather gets ________ tomorrow, we won’t go to the beach.",
    options:["worse","nicer","more bad","better"], answer:0,
    translation:"(Nếu thời tiết trở nên tồi tệ hơn ngày mai, chúng ta sẽ không đi biển.)"},
    
  { q:"Would you like to go to the cinema with me? — B: _____________________",
    options:["Yes, I watch films every day.","Yes, I don't like it.","I'd love to. Thanks.","We can go there together."],
    answer:2, translation:"(Mình rất muốn. Cảm ơn.)"},

  { q:"Do you fancy going out for a drink? — B: _____________________",
    options:["I usually drink tea.","Sure, thanks.","Why are you asking?","No, I prefer coffee."],
    answer:1, translation:"(Chắc chắn, cảm ơn.)"},

  { q:"Would you like to come to my house this afternoon? — B: _____________________",
    options:["That's very kind of you. Thanks.","No, I can go there myself.","Yes, I like staying at home.","I think I can."],
    answer:0, translation:"(Thật tử tế. Cảm ơn.)"},

  { q:"What leisure activities do you usually do with your mum? — B: _____________________",
    options:["She enjoys doing yoga.","She goes to work at 7 a.m.","She watches TV in her leisure time.","We cook, do DIY, and cycle together."],
    answer:3, translation:"(Chúng tôi nấu ăn, làm đồ DIY và đạp xe cùng nhau.)"},

  { q:"How do you feel when you spend time with your mum? — B: _____________________",
    options:["Yes, I'd love to.","I feel very happy.","I like it, too.","I love cooking with her."],
    answer:1, translation:"(Mình cảm thấy rất hạnh phúc.)"},

  { q:"Tom: How about playing a game of chess? - Mai: ______.",
    options:["No, that's a waste of time.","I'd love to. But I have to finish my homework first","Chess is interesting to play","I'm sorry. Don't ask me to do that"],
    answer:1, translation:"(Mình rất muốn, nhưng phải làm bài tập xong trước.)"},

  { q:"Mai: ______? - Ann: Yes, certainly.",
    options:["Can I join you in this game","Will I join you in this game","Shall you join us in this game","Should you join us in this game"],
    answer:0, translation:"(Mình có thể tham gia trò chơi cùng bạn không?)"},

  { q:"Nick: Could you tell me how I can deal with a bully? - Mi: ______.",
    options:["That's very kind of you. Thanks","Who's he? I don't know him","You should talk to your parents about him","You shouldn't talk to your parents about him"],
    answer:2, translation:"(Bạn nên nói với cha mẹ về cậu ấy.)"},

  { q:"Teacher: Would you like to discuss the causes of your stress in our forum? - Student: ______.",
    options:["No, I wouldn't","That's a good idea","Yes, I would join the forum","That's very kind of you"],
    answer:1, translation:"(Đó là một ý hay.)"},

  { q:"Minh: ______? - Tom: Certainly. Go past this building, then turn left. It's right in front of you there.",
    options:["Would you show me the way to the library, please","Could you show me the way to the library, please","Should you show me the way to the library, please","May you show me the way to the library, please"],
    answer:1, translation:"(Bạn có thể chỉ đường đến thư viện giúp tôi không?)"},

  { q:"Tom / run / fast / Peter → choose the best sentence:",
    options:["Tom runs more fast than Peter.","Tom runs the fastest than Peter.","Tom runs faster than Peter.","Tom runs fastly than Peter."],
    answer:2, translation:"(Tom chạy nhanh hơn Peter.)"},

  { q:"Mai / sing / beautifully / her sister → choose the best sentence:",
    options:["Mai sings more beautifully than her sister.","Mai sings beautifuller than her sister.","Mai sings most beautifully than her sister.","Mai sings beautiful than her sister."],
    answer:0, translation:"(Mai hát đẹp hơn chị cô ấy.)"},

  { q:"My father / drive / carefully / my brother → choose the best sentence:",
    options:["My father drives more carefully than my brother.","My father drives carefullier than my brother.","My father drives most carefully than my brother.","My father drives careful than my brother."],
    answer:0, translation:"(Bố tôi lái xe cẩn thận hơn em tôi.)"},

  { q:"The students / do / homework / quickly / last week → choose:",
    options:["The students do their homework quicker than last week.","The students did their homework quicker than last week.","The students did their homework more quickly than last week.","The students did their homework most quickly than last week."],
    answer:2, translation:"(Các học sinh đã làm bài nhanh hơn so với tuần trước.)"},

  { q:"She / get up / early / her mother → choose:",
    options:["She gets up early than her mother.","She gets up earlier than her mother.","She gets up more early than her mother.","She gets up most early than her mother."],
    answer:1, translation:"(Cô ấy thức dậy sớm hơn mẹ cô ấy.)"}
];

export const soundQuestions: SoundQuestion[] = [
  { q: "1. A. ap<u>a</u>rtment  B. <u>a</u>fraid  C. n<u>a</u>tion  D. ban<u>a</u>na",
    options:["apartment","afraid","nation","banana"], answer:2, textToSpeak:"apartment, afraid, nation, banana",
    note:"Âm 'a' trong 'nation' phát âm là /eɪ/, các âm còn lại là /ə/."},
  { q: "2. A. answ<u>er</u>  B. moth<u>er</u>  C. genero<u>u</u>s  D. t<u>er</u>m",
    options:["answer","mother","generous","term"], answer:3, textToSpeak:"answer, mother, generous, term",
    note: "Phần gạch chân trong 'term' phát âm là /ɜːm/, khác với các từ còn lại." },
  { q: "3. A. c<u>o</u>ntinue  B. pr<u>o</u>ject  C. c<u>o</u>mpare  D. c<u>o</u>ntrol",
    options:["continue","project","compare","control"], answer:1, textToSpeak:"continue, project, compare, control",
    note: "Âm 'o' trong 'project' phát âm là /ɒ/, còn trong các từ khác là /ə/." },
  { q: "4. A. <u>u</u>ncle  B. pict<u>u</u>re  C. s<u>u</u>ggest  D. s<u>u</u>rprise",
    options:["uncle","picture","suggest","surprise"], answer:0, textToSpeak:"uncle, picture, suggest, surprise",
    note: "Âm 'u' trong 'uncle' phát âm là /ʌ/, trong các từ còn lại là /ə/." },
  { q: "5. A. fam<u>ou</u>s  B. danger<u>ou</u>s  C. journ<u>ey</u>  D. anxi<u>ou</u>s",
    options:["famous","dangerous","journey","anxious"], answer:2, textToSpeak:"famous, dangerous, journey, anxious",
    note: "Phần 'ey' trong 'journey' phát âm là /i/, khác với âm /əs/ trong các từ còn lại." },
  { q: "6. A. gr<u>ou</u>p  B. t<u>ou</u>r  C. s<u>ou</u>p  D. w<u>ou</u>nd",
    options:["group", "tour", "soup", "wound"], answer: 1, textToSpeak:"group, tour, soup, wound",
    note: "Âm 'ou' trong 'tour' phát âm là /ʊə/, trong các từ còn lại là /uː/." },
  { q: "7. A. leis<u>ure</u>  B. cult<u>ure</u>  C. nat<u>ure</u>  D. s<u>ure</u>",
    options:["leisure", "culture", "nature", "sure"], answer: 3, textToSpeak:"leisure, culture, nature, sure",
    note: "Từ 'sure' có cách phát âm /ʃʊər/ khác biệt so với các từ còn lại." },
  { q: "8. A. z<u>oo</u>  B. p<u>oo</u>l  C. p<u>oo</u>r  D. f<u>oo</u>d",
    options:["zoo", "pool", "poor", "food"], answer: 2, textToSpeak:"zoo, pool, poor, food",
    note: "Âm 'oo' trong 'poor' phát âm là /ʊə/, trong các từ còn lại là /uː/." },
  { q: "9. A. <u>oi</u>l  B. v<u>oi</u>ce  C. b<u>oi</u>l  D. s<u>o</u>ft",
    options:["oil", "voice", "boil", "soft"], answer: 3, textToSpeak:"oil, voice, boil, soft",
    note: "Từ 'soft' có âm /ɒ/, khác với âm /ɔɪ/ trong các từ còn lại." },
  { q: "10. A. s<u>o</u>re  B. destr<u>oy</u>  C. j<u>oy</u>  D. ann<u>oy</u>",
    options:["sore", "destroy", "joy", "annoy"], answer: 0, textToSpeak:"sore, destroy, joy, annoy",
    note: "Từ 'sore' có âm /ɔː/, khác với âm /ɔɪ/ trong các từ còn lại." }
];

export const readingPassages: ReadingPassage[] = [
  {
    id:'bath',
    title:'Take a Bath!',
    passage:`Traveling is fun because you can see how people in other parts of the world live. One thing travelers don't often think about before traveling is how other cultures bathe. And bathrooms in many countries may be different from the kind you are used to.

In the United States, most people take a shower once a day in the morning. The showerhead is usually mounted on the wall and cannot be moved. The bather simply stands under the water, gets wet, scrubs with soap and often a washcloth, and then rinses off.

Children often take a bath each night and enjoy playing with small toys such as boats and rubber ducks. Many adults, especially women, enjoy a soothing bath to get rid of stress at the end of the day.

It is important to remember that when you take a shower or bath in the United States, you should be careful to keep the water inside the bathtub or shower. Unlike bathrooms in many countries, there is no drain in the floor. If water gets on the floor it cannot go anywhere and must be cleaned up with a towel or mop. It can also cause problems for the floor. So be careful.`,
    vn:`Du lịch thật vui vì bạn có thể thấy cách sống của người ở những vùng khác nhau. Một điều mà khách du lịch thường không nghĩ trước khi đi là cách tắm của các nền văn hóa khác. Và phòng tắm ở nhiều quốc gia có thể khác với loại mà bạn quen dùng.

Tại Hoa Kỳ, hầu hết mọi người tắm vòi hoa sen một lần mỗi ngày vào buổi sáng. Vòi sen thường được gắn trên tường và không thể di chuyển. Người tắm chỉ đứng dưới nước, làm ướt, chà xà phòng và thường dùng khăn rửa, rồi xả sạch.

Trẻ em thường tắm vào mỗi buổi tối và thích chơi với đồ chơi nhỏ như thuyền và vịt cao su. Nhiều người lớn, đặc biệt là phụ nữ, thích một bồn tắm thư giãn để giải tỏa căng thẳng vào cuối ngày.

Cần lưu ý rằng khi tắm vòi sen hoặc bồn tắm ở Hoa Kỳ, bạn nên cẩn thận giữ nước trong bồn hoặc vòi sen. Khác với phòng tắm ở nhiều nước, ở đó không có lỗ thoát nước trên sàn. Nếu nước tràn ra sàn thì không chảy đi đâu và phải lau bằng khăn hoặc cây lau. Nó cũng có thể gây hại cho sàn nhà. Vì vậy hãy cẩn thận.`,
    questions:[
      { q:"What the traveler don't often think about?", options:["Food","How other cultures bathe","Weather","Transport"], answer:1, translation:"(Khách du lịch thường không nghĩ về cách tắm của các nền văn hóa khác.)"},
      { q:"When do Americans often take a shower?", options:["Morning","Night","Afternoon","Evening"], answer:0, translation:"(Người Mỹ thường tắm vào buổi sáng.)"},
      { q:"Children often take a bath each _______.", options:["morning","afternoon","night","weekend"], answer:2, translation:"(Trẻ em thường tắm mỗi buổi tối.)"},
      { q:"What should you remember when taking a shower or bath in the United States?", options:["Keep water inside the bathtub","Leave floor wet","Use more soap","Open floor drain"], answer:0, translation:"(Hãy giữ nước trong bồn tắm hoặc vòi sen.)"}
    ]
  },
  {
    id:'hobby',
    title:'About hobbies',
    passage:`There are many reasons why it is important to have a hobby. It will give you a pleasure and help you relax. Many old people enjoy gardening. They grow a lot of trees and vegetables, so they can sell them for some money. In addition, a hobby can help you connect with other people. If you like collecting stamps, you can join a stamp club to share your albums with other collectors.`,
    vn:`Có nhiều lý do vì sao việc có một sở thích lại quan trọng. Nó mang lại niềm vui và giúp bạn thư giãn. Nhiều người già thích làm vườn. Họ trồng nhiều cây và rau củ, vì vậy họ có thể bán kiếm thêm tiền. Ngoài ra, sở thích có thể giúp bạn kết nối với người khác. Nếu bạn thích sưu tập tem, bạn có thể tham gia câu lạc bộ tem để chia sẻ bộ sưu tập với người khác.`,
    questions:[
      { q:"Why is a hobby important?", options:["Bring pleasure and relax","Make you tired","Spend lots of money","Cause stress"], answer:0, translation:"(Sở thích mang lại niềm vui và giúp thư giãn.)"},
      { q:"What do many old people enjoy?", options:["Gardening","Reading only","Dancing","Flying"], answer:0, translation:"(Nhiều người già thích làm vườn.)"},
      { q:"If you like collecting stamps, what can you do?", options:["Join a stamp club","Throw them away","Hide them","Sell them only"], answer:0, translation:"(Bạn có thể tham gia câu lạc bộ tem.)"}
    ]
  },
  {
    id:'my_hobbies',
    title:'My Hobbies',
    passage:`Almost everybody has some kinds of hobby. My hobbies are listening to music and watching television. 
I am very fond of music. When I am free, I often listen to my favorite songs from an old cassette recorder. At weekends, I usually go to music shops in the downtown areas to buy good CDs. Of the famous pop singers, I prefer Frank Sinatra, Elvis Presley, Madonna and Paul McCartney. I also spend an hour after dinner watching news and documentary programmes. I particularly enjoy the programme '' The World Here and There '' because it broadens my knowledge of nature and human civilizations. 
I think that my hobbies are very useful. They widen my knowledge, relax my mind, and make me feel better about myself.`,
    vn:`Hầu như ai cũng có một vài sở thích nào đó. Sở thích của tôi là nghe nhạc và xem tivi.
Tôi rất thích âm nhạc. Khi rảnh rỗi, tôi thường nghe những bài hát yêu thích từ một chiếc máy cassette cũ. Vào cuối tuần, tôi thường đến các cửa hàng âm nhạc ở khu trung tâm để mua những đĩa CD hay. Trong số các ca sĩ nhạc pop nổi tiếng, tôi thích Frank Sinatra, Elvis Presley, Madonna và Paul McCartney. Tôi cũng dành một giờ sau bữa tối để xem tin tức và các chương trình tài liệu. Tôi đặc biệt thích chương trình "Thế giới đây đó" vì nó mở rộng kiến thức của tôi về thiên nhiên và các nền văn minh nhân loại.
Tôi nghĩ rằng sở thích của mình rất hữu ích. Chúng mở rộng kiến thức, giúp tôi thư giãn và làm tôi cảm thấy tốt hơn về bản thân.`,
    questions:[
      { q:"The writer’s hobbies are _______.", options:["listening to music and playing games.","playing games and watching TV.","watching TV and listening to music.","reading books and playing games."], answer:2, translation:"(Sở thích của tác giả là xem TV và nghe nhạc.)"},
      { q:"The writer often listens to his favorite songs from _______.", options:["a cassette recorder","a laptop","a mobile phone","a computer"], answer:0, translation:"(Tác giả thường nghe các bài hát yêu thích từ một chiếc máy cassette.)"},
      { q:"What does he usually do at weekends?", options:["He usually listens to music with his friends.","He usually stays at home and listens to music.","He usually listens to music at music shops.","He usually goes downtown to buy CDS."], answer:3, translation:"(Anh ấy thường đi đến trung tâm thành phố để mua đĩa CD.)"},
      { q:"Why does he enjoy the programme “The World Here and There”?", options:["Because he can see his most famous singers.","Because it widens his knowledge.","Because it contains some music programmes.","Because he prefers to listen to Paul Cartney."], answer:1, translation:"(Bởi vì nó mở rộng kiến thức của anh ấy.)"}
    ]
  },
  {
    id:'social_networking_negative',
    title:'Negative Effects of Social Networking',
    passage:`One of the most obvious negative aspects of social networking is losing face- to-face contact with other people. Teens are sitting around with their phone in their hands all day long, tapping messages onto screens instead of communicating with real people. Many teenagers feel more comfortable with virtual friends than with real ones. The majority think that it is easier to chat on the Internet because they lack communication skills.
It is also true that parents often have no knowledge about what their kids do with their phones or computer. Crosby says that, "While kids are plugged in to social media, only about 40% of parents are involved themselves." And because parents don't know the full picture, they also don't know how to deal with a teenager's potential overuse of social media and might not even be aware that a problem exists. Therefore, social networking can be much more immediately engaging with the teenager's life than parents are, and this fact makes virtual communication feels more "real" than face-to-face communication.`,
    vn:`Một trong những khía cạnh tiêu cực rõ ràng nhất của mạng xã hội là mất đi sự tiếp xúc trực tiếp với người khác. Các bạn trẻ ngồi quanh với chiếc điện thoại trên tay cả ngày, gõ tin nhắn lên màn hình thay vì giao tiếp với người thật. Nhiều bạn cảm thấy thoải mái hơn với bạn bè ảo so với bạn bè thật. Đa số cho rằng trò chuyện trên Internet dễ dàng hơn vì họ thiếu kỹ năng giao tiếp.
Cũng đúng là cha mẹ thường không biết con mình làm gì với điện thoại hoặc máy tính. Crosby nói rằng, "Trong khi trẻ em kết nối với mạng xã hội, chỉ khoảng 40% phụ huynh tham gia." Và vì cha mẹ không biết toàn cảnh, họ cũng không biết cách đối phó với việc con mình có thể lạm dụng mạng xã hội và thậm chí có thể không nhận thức được rằng có vấn đề tồn tại. Do đó, mạng xã hội có thể tương tác với cuộc sống của thanh thiếu niên một cách trực tiếp hơn nhiều so với cha mẹ, và thực tế này làm cho giao tiếp ảo có cảm giác "thật" hơn giao tiếp trực tiếp.`,
    questions:[
      { q:"What is the main idea of the passage?", options:["Parents should use social networks more to understand their children.","Students are using social networks too much.","Social networking brings negative effects to student’s face-to-face communication.","Virtual life is easier than real life."], answer:2, translation:"(Ý chính là mạng xã hội gây ra những ảnh hưởng tiêu cực đến giao tiếp trực tiếp của học sinh.)"},
      { q:"What do most teenagers think about chatting on the Internet?", options:["Chatting on the Internet is easier than talking with real people.","Chatting on the Internet is more difficult than talking with real people.","Chatting on the Internet is funnier than talking with real people.","Chatting on the Internet is more boring than talking with real people."], answer:0, translation:"(Hầu hết thanh thiếu niên nghĩ rằng trò chuyện trên Internet dễ dàng hơn nói chuyện với người thật.)"},
      { q:"The percentage of 40% refers to", options:["The number of parents who let their children use social media.","The number of parents who do not want their children to use media.","The number of parents who use social media.","The number of parents who do not use social media."], answer:2, translation:"(Tỷ lệ 40% đề cập đến số lượng phụ huynh sử dụng mạng xã hội.)"},
      { q:"Which sentence is NOT TRUE according to the passage?", options:["The majority of teenagers find it easier to communicate with virtual friend","The majority of teenagers lacks communication skill.","The majority of parents know how to use social media with their children","The majority of parents do not know how to deal with their children overuse of social media."], answer:2, translation:"(Câu không đúng là: Đa số phụ huynh biết cách sử dụng mạng xã hội với con cái.)"},
      { q:"Which of the following best explains the word “overuse” in the passage?", options:["using something overnight","using something too much","using something without thinking","using something with carelessness"], answer:1, translation:"(Từ 'overuse' (lạm dụng) có nghĩa là sử dụng cái gì đó quá nhiều.)"}
    ]
  },
  {
    id:'vietnamese_villages',
    title:'Life in Vietnamese Villages',
    passage:`With the habit of working in teams and being helpful to one other, villagers usually earn their living from farming, raising livestock and making handicrafts. They live in a small community with a temple or a communal cultural house where great events, such as festivals worshipping the village god and traditional games are organized. Villagers in the Southern usually live in houses lined up along central road and built on stilts to keep above flood waters. Along the coastal lines, fishermen depend on the sea as a means of livelihood. In the Central of Vietnam, a place suffering lots of natural disasters all the year round, citizens tend to be more studious and hard-working than those in regions with favourable conditions. People in the central highlands and the northern mountains live by growing rice, rubber trees coffee and tea as well as hunting.`,
    vn:`Với thói quen làm việc nhóm và giúp đỡ lẫn nhau, người dân làng thường kiếm sống bằng nghề nông, chăn nuôi và làm hàng thủ công. Họ sống trong một cộng đồng nhỏ với một ngôi đền hoặc một nhà văn hóa chung nơi các sự kiện lớn như lễ hội thờ cúng thành hoàng làng và các trò chơi truyền thống được tổ chức. Dân làng ở miền Nam thường sống trong những ngôi nhà xếp dọc theo con đường trung tâm và được xây trên cọc để tránh nước lụt. Dọc theo các bờ biển, ngư dân phụ thuộc vào biển như một phương tiện sinh nhai. Ở miền Trung Việt Nam, một nơi phải chịu nhiều thiên tai quanh năm, người dân có xu hướng hiếu học và chăm chỉ hơn so với những người ở các vùng có điều kiện thuận lợi. Người dân ở Tây Nguyên và các vùng núi phía Bắc sống bằng nghề trồng lúa, cây cao su, cà phê, chè cũng như săn bắn.`,
    questions:[
      { q:"Which can be the topic of the passage?", options:["Villagers across the country","Villagers around the world","Vietnamese life in the countryside","Vietnamese life in the city"], answer:2, translation:"(Chủ đề của đoạn văn có thể là cuộc sống của người Việt ở nông thôn.)"},
      { q:"Which activity is NOT MENTIONED as a way for villagers to earn their livings?", options:["Farming","Fishing","Studying","Hunting"], answer:2, translation:"(Học tập không được đề cập như một cách kiếm sống của người dân làng.)"},
      { q:"Why do Southern villagers need to build their houses on stilt?", options:["To protect the house from being attacked by wild animals","To protect the house from being flooded","To protect the house from earthquakes","To protect the house from evil things"], answer:1, translation:"(Người dân làng miền Nam cần xây nhà trên cọc để bảo vệ nhà khỏi bị ngập lụt.)"},
      { q:"Which sentence is NOT TRUE according to the passage?", options:["There are many disasters in the Central of Vietnam","Houses in the Southern part of Vietnam often","People in the Northern Mountainous earn their livings by hunting","Villagers often work individually"], answer:3, translation:"(Câu không đúng là: Dân làng thường làm việc cá nhân.)"},
      { q:"Which explanation has the closest meaning to the word “studious” in the passage?", options:["spending a lot of time studying","lacking of academic knowledge","being lazy in studying","being very intelligent"], answer:0, translation:"('Studious' (hiếu học) có nghĩa gần nhất với 'dành nhiều thời gian học tập'.)"}
    ]
  },
  {
    id:'country_life_pros_cons',
    title:'Country Life: Pros and Cons',
    passage:`Living in the country is something that people from the city often dream about. However, in reality, it has both advantages and disadvantages.
There are certainly many advantages to living in the country. First, you can enjoy peace and quietness. Moreover, people tend to be friendlier. A further advantage is that there is less traffic, so it is safer for young children.
However, there are certain disadvantages or drawbacks to life outside the city. First, because there are fewer people, you are likely to have few friends. In addition, entertainment is difficult to find, particularly in the evening. Furthermore, the fact that there are fewer shops and services means that it is hard to find jobs.
In short, it can be seen the country is more suitable for some people than others. On the whole, it is often the best for those who are retired or who have young children. In contrast, young people who have a career are better provided in the city.`,
    vn:`Sống ở nông thôn là điều mà người thành phố thường mơ ước. Tuy nhiên, trên thực tế, nó có cả ưu và nhược điểm.
Chắc chắn có nhiều lợi thế khi sống ở nông thôn. Đầu tiên, bạn có thể tận hưởng sự yên bình và tĩnh lặng. Hơn nữa, mọi người có xu hướng thân thiện hơn. Một lợi thế nữa là có ít giao thông hơn, vì vậy an toàn hơn cho trẻ nhỏ.
Tuy nhiên, có những nhược điểm nhất định đối với cuộc sống ngoài thành phố. Đầu tiên, vì có ít người hơn, bạn có thể sẽ có ít bạn bè. Ngoài ra, giải trí rất khó tìm, đặc biệt là vào buổi tối. Hơn nữa, việc có ít cửa hàng và dịch vụ hơn có nghĩa là khó tìm việc làm.
Tóm lại, có thể thấy rằng nông thôn phù hợp với một số người hơn những người khác. Nhìn chung, nó thường là tốt nhất cho những người đã nghỉ hưu hoặc có con nhỏ. Ngược lại, những người trẻ có sự nghiệp sẽ được cung cấp tốt hơn ở thành phố.`,
    questions:[
      { q:"According to the passage, living in the country has ________.", options:["only good points","only bad points","both good and bad points","no disadvantages"], answer:2, translation:"(Theo đoạn văn, sống ở nông thôn có cả điểm tốt và điểm xấu.)"},
      { q:"How many advantages does living in the county have?", options:["two","three","four","no"], answer:1, translation:"(Sống ở nông thôn có ba ưu điểm.)"},
      { q:"Living in the country is safer for young children because ________.", options:["there is less traffic","there are few shops","there are fewer people","there are few services"], answer:0, translation:"(Sống ở nông thôn an toàn hơn cho trẻ nhỏ vì có ít giao thông hơn.)"},
      { q:"Which of the following statements is NOT true according to the passage?", options:["People in the country tend to be friendlier than people in the city.","It’s hard to find entertainment in the country.","There are fewer shops and services in the country.","The country is only suitable for retired people."], answer:3, translation:"(Câu không đúng là: Nông thôn chỉ phù hợp với người đã nghỉ hưu.)"},
      { q:"Having few friends is ________.", options:["one of drawbacks to life in the country","the only disadvantage to living in the countryside","one of certain drawbacks to life outside the city","one of certain advantages to life outside the city"], answer:2, translation:"(Có ít bạn bè là một trong những nhược điểm nhất định của cuộc sống ngoài thành phố.)"}
    ]
  },
  {
    id: 'nam_smartphone_story',
    title: 'A Smartphone Story (Gap-fill)',
    passage: `Nam was a good student. But he started using a smartphone and spending too much time on (1) __________ like Facebook and TikTok. He also liked joining in chit-chat and game (2) __________ for teens. He spent a lot of time (3) __________ notifications. He even neglected his schoolwork, and stopped (4) __________ with his classmates, friends, and family members. One day Nam saw a video clip about a boy who was addicted to games, and had no friends, so when the boy was feeling down, he (5) __________ others. Nam realised that he also had no more friends, except his younger brother.`,
    vn: `Nam là một học sinh giỏi. Nhưng cậu bắt đầu sử dụng điện thoại thông minh và dành quá nhiều thời gian cho (1) __________ như Facebook và TikTok. Cậu cũng thích tham gia vào các (2) __________ tán gẫu và game dành cho thanh thiếu niên. Cậu dành nhiều thời gian để (3) __________ thông báo. Cậu thậm chí còn xao nhãng việc học, và ngừng (4) __________ với bạn cùng lớp, bạn bè và các thành viên trong gia đình. Một ngày nọ, Nam xem một đoạn video về một cậu bé nghiện game và không có bạn bè, vì vậy khi cậu bé cảm thấy buồn chán, cậu đã (5) __________ người khác. Nam nhận ra rằng mình cũng không còn bạn bè nào nữa, ngoại trừ em trai mình.`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["forum", "social media", "website", "notifications"], answer: 1, translation: "(Anh ấy dành quá nhiều thời gian cho mạng xã hội.)" },
      { q: "2. Choose the best word for blank (2).", options: ["notifications", "posts", "forums", "videos"], answer: 2, translation: "(Anh ấy tham gia các diễn đàn game.)" },
      { q: "3. Choose the best word for blank (3).", options: ["checking", "posting", "uploading", "browsing"], answer: 0, translation: "(Anh ấy dành nhiều thời gian kiểm tra thông báo.)" },
      { q: "4. Choose the best word for blank (4).", options: ["browsing", "logging on", "communicating", "coaching"], answer: 2, translation: "(Anh ấy ngừng giao tiếp với mọi người.)" },
      { q: "5. Choose the best word for blank (5).", options: ["bullied", "connected", "helped", "joined"], answer: 0, translation: "(Cậu bé trong video đã bắt nạt người khác.)" }
    ]
  },
  {
    id: 'importance_of_hobbies_gapfill',
    title: 'The Importance of Hobbies (Gap-fill)',
    passage: `There are many reasons why it (1) _______ important to have a hobby. It will give you a pleasure (2) _______ help you relax. Many old people enjoy gardening. They (3) ____ a lot of trees and vegetables, so they can sell them for some money. In addition, a hobby can help you connect with other people. If you like (4) ____ stamps, you can join a stamp club to share your albums with other collectors. If your hobby is carving eggshells, you can give your products to your friends (5) ____ gifts.`,
    vn: `Có nhiều lý do tại sao việc (1) _______ quan trọng để có một sở thích. Nó sẽ mang lại cho bạn niềm vui (2) _______ giúp bạn thư giãn. Nhiều người già thích làm vườn. Họ (3) ____ rất nhiều cây cối và rau quả, vì vậy họ có thể bán chúng để kiếm một ít tiền. Ngoài ra, một sở thích có thể giúp bạn kết nối với những người khác. Nếu bạn thích (4) ____ tem, bạn có thể tham gia một câu lạc bộ tem để chia sẻ album của mình với các nhà sưu tập khác. Nếu sở thích của bạn là khắc vỏ trứng, bạn có thể tặng sản phẩm của mình cho bạn bè (5) ____ quà tặng.`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["have", "do", "are", "is"], answer: 3, translation: "(Tại sao nó lại quan trọng.)" },
      { q: "2. Choose the best word for blank (2).", options: ["and", "but", "or", "so"], answer: 0, translation: "(Niềm vui và sự thư giãn.)" },
      { q: "3. Choose the best word for blank (3).", options: ["grows", "to grow", "growing", "grow"], answer: 3, translation: "(Họ trồng nhiều cây.)" },
      { q: "4. Choose the best word for blank (4).", options: ["gardening", "playing", "selling", "collecting"], answer: 3, translation: "(Nếu bạn thích sưu tập tem.)" },
      { q: "5. Choose the best word for blank (5).", options: ["as", "for", "in", "with"], answer: 0, translation: "(Tặng như một món quà.)" }
    ]
  },
  {
    id: 'protecting_environment_gapfill',
    title: 'Protecting the Environment (Gap-fill)',
    passage: `Poor farmers use the (1) __________ land over and over. The land also needs a rest so that it (2) __________ be better and ready for the following crop. (3) __________ farmers must have food to support their lives. They cut down (4) __________ for firewood and for soil. In some areas where all trees are (5) __________, the land becomes a desert. No one wants to live in the desert, but people still need wood to prepare for their meals and warm them up in the winter. It’s hard to (6) __________ the awareness of the poor to save the environment for the future.`,
    vn: `Những người nông dân nghèo sử dụng (1) __________ mảnh đất lặp đi lặp lại. Đất cũng cần nghỉ ngơi để (2) __________ tốt hơn và sẵn sàng cho vụ mùa tiếp theo. (3) __________ nông dân phải có thức ăn để duy trì cuộc sống. Họ chặt (4) __________ để lấy củi và đất. Ở một số khu vực mà tất cả cây cối đều (5) __________, đất đai trở thành sa mạc. Không ai muốn sống trong sa mạc, nhưng người ta vẫn cần gỗ để chuẩn bị bữa ăn và sưởi ấm vào mùa đông. Thật khó để (6) __________ nhận thức của người nghèo về việc bảo vệ môi trường cho tương lai.`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["similar", "same", "likely", "alike"], answer: 1, translation: "(Sử dụng cùng một mảnh đất.)" },
      { q: "2. Choose the best word for blank (2).", options: ["will", "have", "used to", "seems"], answer: 0, translation: "(Để nó sẽ tốt hơn.)" },
      { q: "3. Choose the best word for blank (3).", options: ["Therefore", "However", "So", "Moreover"], answer: 1, translation: "(Tuy nhiên, nông dân phải có thức ăn.)" },
      { q: "4. Choose the best word for blank (4).", options: ["trees", "plants", "bushes", "leaves"], answer: 0, translation: "(Họ chặt cây.)" },
      { q: "5. Choose the best word for blank (5).", options: ["disappeared", "gone", "done", "made"], answer: 1, translation: "(Nơi tất cả cây cối đã biến mất.)" },
      { q: "6. Choose the best word for blank (6).", options: ["seems", "rise", "raise", "height"], answer: 2, translation: "(Khó để nâng cao nhận thức.)" }
    ]
  },
  {
    id: 'longs_holiday_gapfill',
    title: "Long's Summer Holiday (Gap-fill)",
    passage: `Last summer, Long went (1) __________ a holiday for two weeks to the island of Cat Ba. He (2) __________ a hotel which had a wonderful swimming pool and beautiful views of the sea. It was in a village where the local people went fishing in the winter, and foreign visitors came in the summer. 
Long spent his first day on the beach, but on the second day he felt very ill. First, he was too hot, then he was too cold. He couldn't understand why he felt (3) __________ that. So he went to see the local doctor, who was a very nice man, and (4) __________ voice was so sweet.
"Summer is a time when people often feel ill," the doctor said. "It's too hot for most of us! (5) __________ this medicine, and stay out of the sun." Long took the doctor's (6) __________ and stayed in his room for the rest of his holiday. He soon felt better. "What a cheap holiday!" he thought happily.`,
    vn: `Mùa hè năm ngoái, Long đã đi (1) __________ một kỳ nghỉ hai tuần đến đảo Cát Bà. Anh ấy đã (2) __________ một khách sạn có hồ bơi tuyệt vời và tầm nhìn đẹp ra biển. Đó là một ngôi làng nơi người dân địa phương đi câu cá vào mùa đông, và du khách nước ngoài đến vào mùa hè.
Long đã dành ngày đầu tiên của mình trên bãi biển, nhưng vào ngày thứ hai anh ấy cảm thấy rất mệt. Đầu tiên, anh ấy quá nóng, sau đó anh ấy quá lạnh. Anh không thể hiểu tại sao mình lại cảm thấy (3) __________ như vậy. Vì vậy, anh đã đến gặp bác sĩ địa phương, một người đàn ông rất tốt bụng, và (4) __________ giọng nói rất ngọt ngào.
"Mùa hè là thời điểm mọi người thường bị ốm," bác sĩ nói. "Trời quá nóng đối với hầu hết chúng ta! (5) __________ thuốc này, và tránh nắng." Long đã nghe theo (6) __________ của bác sĩ và ở trong phòng mình trong phần còn lại của kỳ nghỉ. Anh sớm cảm thấy khỏe hơn. "Thật là một kỳ nghỉ rẻ tiền!" anh vui vẻ nghĩ.`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["to", "for", "on", "in"], answer: 2, translation: "(Đi nghỉ mát.)" },
      { q: "2. Choose the best word for blank (2).", options: ["lived", "rented", "hired", "stayed"], answer: 1, translation: "(Anh ấy đã thuê một khách sạn.)" },
      { q: "3. Choose the best word for blank (3).", options: ["like", "as", "so", "Ø"], answer: 0, translation: "(Cảm thấy như vậy.)" },
      { q: "4. Choose the best word for blank (4).", options: ["spoke", "an", "who", "whose"], answer: 3, translation: "(Người mà có giọng nói...) (whose dùng cho sở hữu)" },
      { q: "5. Choose the best word for blank (5).", options: ["Eat", "Drink", "Take", "Have"], answer: 2, translation: "(Uống thuốc này.)" },
      { q: "6. Choose the best word for blank (6).", options: ["chance", "advice", "opportunity", "advise"], answer: 1, translation: "(Nghe theo lời khuyên của bác sĩ.)" }
    ]
  },
  {
    id:'email_leisure_gapfill',
    title:'Email: My Leisure Activities (Gap-fill)',
    passage:`Hi Linh,
How are you? I hope you’re doing well. I’d like to tell you about how I spend my leisure time.
I often spend time with my friends at the weekend. We love going to the park and sometimes we play badminton together. It’s really (1)  __________!
I also enjoy (2) __________ books in my free time. It helps me learn new things and improve my vocabulary. My sister likes painting, but she paints (3)  __________ than me because she takes an art class every week. In my opinion, watching TV is a(n) (4) __________ activity because it can both entertain and educate us. I sometimes play the guitar, (5) __________ my brother prefers playing the piano.

Write soon and tell me about your leisure time!
Best,
Mai`,
    vn:`Chào Linh,
Bạn khỏe không? Mình hy vọng bạn vẫn ổn. Mình muốn kể cho bạn nghe về cách mình dành thời gian rảnh rỗi.
Mình thường dành thời gian với bạn bè vào cuối tuần. Chúng mình thích đi công viên và đôi khi cùng nhau chơi cầu lông. Thật sự rất (1) __________!
Mình cũng thích (2) __________ sách trong thời gian rảnh. Nó giúp mình học hỏi những điều mới và cải thiện vốn từ vựng. Chị gái mình thích vẽ, nhưng chị ấy vẽ (3) __________ hơn mình vì chị ấy tham gia lớp học nghệ thuật hàng tuần. Theo mình, xem TV là một hoạt động (4) __________ vì nó vừa có thể giải trí vừa giáo dục chúng ta. Mình thỉnh thoảng chơi guitar, (5) __________ anh trai mình lại thích chơi piano hơn.

Hãy sớm viết thư và kể cho mình nghe về thời gian rảnh của bạn nhé!
Thân,
Mai`,
    questions:[
      { q:"1. Choose the best word for blank (1).", options:["relaxing", "relaxed", "relax", "relaxation"], answer:0, translation:"(Nó thật sự thư giãn.)"},
      { q:"2. Choose the best word for blank (2).", options:["read", "to read", "reading", "reads"], answer:2, translation:"(Tôi cũng thích đọc sách.)"},
      { q:"3. Choose the best word for blank (3).", options:["carefully", "more carefully", "most carefully", "careful"], answer:1, translation:"(Cô ấy vẽ cẩn thận hơn tôi.)"},
      { q:"4. Choose the best word for blank (4).", options:["interest", "interesting", "interested", "interests"], answer:1, translation:"(Đó là một hoạt động thú vị.)"},
      { q:"5. Choose the best word for blank (5).", options:["so", "and", "but", "because"], answer:2, translation:"(Tôi chơi guitar, nhưng anh tôi thích piano.)"}
    ]
  },
  {
    id: 'countryside_life_gapfill',
    title: 'Life in the Countryside (Gap-fill)',
    passage: `Life in the countryside is very peaceful and quiet. People often get up early to work on their farms. They enjoy the fresh air and beautiful scenery every day. Many farmers grow rice or raise animals to earn a living. Life here is simple; __________ (1), it can sometimes be hard when the weather is bad. Children in the countryside love outdoor activities. They often play games __________ (2) the field after school or help their parents feed the animals. Visitors usually say the countryside is a very __________ (3) place to live because it is calm and friendly. When tourists come, they often need help to find the way. They usually ask the local people politely, “__________ (4) show me the way to the nearest market?” The people here are always kind and happy to help. Most people in the countryside are hard-working __________ (5). They live a simple but happy life.`,
    vn: `Cuộc sống ở nông thôn rất yên bình và tĩnh lặng. Mọi người thường dậy sớm để làm việc trên trang trại của họ. Họ tận hưởng không khí trong lành và cảnh đẹp mỗi ngày. Nhiều nông dân trồng lúa hoặc chăn nuôi để kiếm sống. Cuộc sống ở đây đơn giản; __________ (1), đôi khi có thể khó khăn khi thời tiết xấu. Trẻ em ở nông thôn yêu thích các hoạt động ngoài trời. Chúng thường chơi các trò chơi __________ (2) cánh đồng sau giờ học hoặc giúp bố mẹ cho gia súc ăn. Du khách thường nói rằng nông thôn là một nơi rất __________ (3) để sống vì nó yên tĩnh và thân thiện. Khi khách du lịch đến, họ thường cần giúp đỡ để tìm đường. Họ thường lịch sự hỏi người dân địa phương, “__________ (4) chỉ cho tôi đường đến chợ gần nhất?” Người dân ở đây luôn tốt bụng và vui vẻ giúp đỡ. Hầu hết mọi người ở nông thôn đều là những __________ (5) chăm chỉ. Họ sống một cuộc sống đơn giản nhưng hạnh phúc.`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["and", "so", "because", "however"], answer: 3, translation: "(Tuy nhiên, đôi khi có thể khó khăn.)" },
      { q: "2. Choose the best word for blank (2).", options: ["at", "in", "on", "to"], answer: 1, translation: "(Chơi trên cánh đồng.)" },
      { q: "3. Choose the best word for blank (3).", options: ["peace", "peacefully", "peaceful", "peaceable"], answer: 2, translation: "(Một nơi yên bình.)" },
      { q: "4. Choose the best word for blank (4).", options: ["Do you", "Could you", "Will you", "May you"], answer: 1, translation: "(Bạn có thể chỉ cho tôi... (lời đề nghị lịch sự).)" },
      { q: "5. Choose the best word for blank (5).", options: ["farm", "farmer", "farming", "farmers"], answer: 3, translation: "(Những người nông dân chăm chỉ.)" }
    ]
  },
  {
    id: 'countryside_ad_gapfill',
    title: 'Advertisement: Countryside Life Day (Gap-fill)',
    passage: `Life in the Countryside!
Do you want to enjoy the beauty of the countryside? Join our Countryside Life Day! You will see farmers loading rice, ploughing a field, milking cows, feeding pigs, (1) __________ fish, and drying rice after the harvest. People here work (2) __________ and earlier than those in the city, (3) __________ they always smile while working. The air is clean and the life is peaceful. (4) __________, life in the countryside can be more difficult because people must work longer hours. Come and join us to (5) __________ real countryside life and feel how happy farmers live every day!`,
    vn: `Cuộc sống ở nông thôn!
Bạn có muốn tận hưởng vẻ đẹp của vùng nông thôn không? Hãy tham gia Ngày hội Cuộc sống Nông thôn của chúng tôi! Bạn sẽ thấy nông dân chất lúa, cày ruộng, vắt sữa bò, cho lợn ăn, (1) __________ cá, và phơi lúa sau vụ gặt. Người dân ở đây làm việc (2) __________ và sớm hơn so với người thành phố, (3) __________ họ luôn mỉm cười khi làm việc. Không khí trong lành và cuộc sống yên bình. (4) __________, cuộc sống ở nông thôn có thể khó khăn hơn vì mọi người phải làm việc nhiều giờ hơn. Hãy đến và tham gia cùng chúng tôi để (5) __________ cuộc sống nông thôn thực sự và cảm nhận những người nông dân sống hạnh phúc mỗi ngày!`,
    questions: [
      { q: "1. Choose the best word for blank (1).", options: ["drying", "catching", "playing", "unloading"], answer: 1, translation: "(Bắt cá.)" },
      { q: "2. Choose the best word for blank (2).", options: ["hard", "hardly", "harder", "more hardly"], answer: 2, translation: "(Làm việc chăm chỉ hơn.)" },
      { q: "3. Choose the best word for blank (3).", options: ["or", "so", "but", "and"], answer: 2, translation: "(...nhưng họ luôn mỉm cười.)" },
      { q: "4. Choose the best word for blank (4).", options: ["However", "Therefore", "Although", "Otherwise"], answer: 0, translation: "(Tuy nhiên, cuộc sống ở nông thôn có thể khó khăn hơn.)" },
      { q: "5. Choose the best word for blank (5).", options: ["surround", "cultivate", "stretch", "experience"], answer: 3, translation: "(Trải nghiệm cuộc sống nông thôn thực sự.)" }
    ]
  },
  {
    id: 'topic_sentences',
    title: 'Finding the Topic Sentence',
    passage: `Read the following short passages and choose the best topic sentence for each.

Passage 1: Nowadays, many teenagers spend a lot of time on their phones. They chat with friends, watch videos or play online games. Although it helps them relax, using the phone too much can affect their eyesight and make them less active.

Passage 2: Teenagers often want to make their own decisions. They may choose their clothes, their hobbies or their friends. Parents should listen to them and give advice when necessary, but not try to control everything.

Passage 3: Doing volunteer work helps teenagers learn new skills and understand people’s lives better. They can join community clean-up days, visit elderly people, or raise funds for poor children. These activities help them become more responsible and caring.`,
    vn: `Đọc các đoạn văn ngắn sau và chọn câu chủ đề phù hợp nhất cho mỗi đoạn.

Đoạn 1: Ngày nay, nhiều thanh thiếu niên dành rất nhiều thời gian cho điện thoại. Họ trò chuyện với bạn bè, xem video hoặc chơi game trực tuyến. Mặc dù giúp họ thư giãn, việc sử dụng điện thoại quá nhiều có thể ảnh hưởng đến thị lực và khiến họ kém năng động hơn.

Đoạn 2: Thanh thiếu niên thường muốn tự mình đưa ra quyết định. Họ có thể chọn quần áo, sở thích hoặc bạn bè của mình. Cha mẹ nên lắng nghe họ và đưa ra lời khuyên khi cần thiết, nhưng không nên cố gắng kiểm soát mọi thứ.

Đoạn 3: Làm công việc tình nguyện giúp thanh thiếu niên học các kỹ năng mới và hiểu rõ hơn về cuộc sống của mọi người. Họ có thể tham gia các ngày dọn dẹp cộng đồng, thăm người già, hoặc gây quỹ cho trẻ em nghèo. Những hoạt động này giúp họ trở nên có trách nhiệm và quan tâm hơn.`,
    questions: [
      { q: "What is the best topic sentence for Passage 1?", options: ["Teenagers should not use social media.", "Many teenagers spend too much time on their phones.", "Teenagers like reading books in their free time.", "Teenagers are becoming more hard-working."], answer: 1, translation: "(Câu chủ đề tốt nhất cho Đoạn 1 là 'Nhiều thanh thiếu niên dành quá nhiều thời gian cho điện thoại.')" },
      { q: "What is the best topic sentence for Passage 2?", options: ["Teenagers want to be independent and make their own choices.", "Teenagers always agree with their parents.", "Parents should not talk to their children.", "Teenagers should never make decisions by themselves."], answer: 0, translation: "(Câu chủ đề tốt nhất cho Đoạn 2 là 'Thanh thiếu niên muốn độc lập và tự đưa ra lựa chọn của mình.')" },
      { q: "What is the best topic sentence for Passage 3?", options: ["Teenagers are not interested in helping others.", "Volunteer work is only for adults.", "Volunteer activities are meaningful for teenagers.", "Teenagers should only focus on studying"], answer: 2, translation: "(Câu chủ đề tốt nhất cho Đoạn 3 là 'Các hoạt động tình nguyện có ý nghĩa đối với thanh thiếu niên.')" }
    ]
  }
];
