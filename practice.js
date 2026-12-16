// Each entry pairs a concept with an example or distinguishing property.
const modules={}
let unit
for(const row of `C Insurance basics / बीमा के सिद्धांत
Risk transfer|जोखिम हस्तांतरण|A business buys insurance against financial loss|व्यवसाय आर्थिक हानि से बचने के लिए बीमा खरीदता है
Risk avoidance|जोखिम से बचाव|A firm stops an unsafe activity entirely|कंपनी असुरक्षित काम पूरी तरह बंद करती है
Loss prevention|हानि की रोकथाम|A store installs locks to reduce theft frequency|दुकान चोरी की संभावना घटाने के लिए ताले लगाती है
Loss reduction|हानि की तीव्रता घटाना|Sprinklers limit damage after fire starts|आग लगने के बाद स्प्रिंकलर नुकसान सीमित करते हैं
Risk retention|जोखिम स्वयं रखना|A shop budgets to pay small losses itself|दुकान छोटे नुकसान स्वयं भरने का बजट बनाती है
Speculative risk|सट्टात्मक जोखिम|A share purchase can yield profit or loss|शेयर खरीदने पर लाभ या हानि दोनों संभव हैं
Pure risk|शुद्ध जोखिम|An accidental injury can cause loss but offers no gain|दुर्घटना में चोट से हानि संभव है पर लाभ नहीं
Law of large numbers|बड़ी संख्याओं का नियम|More independent similar exposures improve average loss estimates|अधिक समान स्वतंत्र जोखिमों से औसत हानि का अनुमान सुधरता है
Moral hazard|नैतिक खतरा|A claimant deliberately inflates a repair invoice|दावेदार जानबूझकर मरम्मत का बिल बढ़ाता है
Physical hazard|भौतिक खतरा|A damaged staircase increases the chance of a fall|टूटी सीढ़ी गिरने की आशंका बढ़ाती है
T Motor insurance / मोटर बीमा
Third-party liability|तृतीय पक्ष दायित्व|The insured driver injures a pedestrian who seeks compensation|बीमित चालक से पैदल यात्री घायल होता है और मुआवजा मांगता है
Own damage|स्वयं के वाहन की क्षति|The owner seeks payment for insured collision damage to her own car|मालिक अपनी कार की बीमित टक्कर क्षति का भुगतान चाहती है
Insured declared value|बीमित घोषित मूल्य|The schedule states the vehicle value used as the basis for a total loss settlement|अनुसूची में वाहन का वह मूल्य है जो पूर्ण हानि के निपटान का आधार है
Voluntary deductible|स्वैच्छिक कटौती|The owner agrees to bear an extra portion of each admissible claim in exchange for a premium discount|प्रीमियम में छूट के लिए मालिक हर स्वीकार्य दावे का अतिरिक्त हिस्सा वहन करता है
No claim bonus|दावा रहित बोनस|An eligible claim-free period earns a discount on the renewal own-damage premium|पात्र दावा रहित अवधि के बाद नवीनीकरण के स्वयं क्षति प्रीमियम में छूट मिलती है
Zero depreciation add-on|शून्य मूल्यह्रास ऐड-ऑन|An optional benefit covers depreciation deductions on eligible replacement parts under its terms|वैकल्पिक लाभ अपनी शर्तों के अधीन बदले गए पात्र पुर्जों की मूल्यह्रास कटौती को कवर करता है
Roadside assistance|सड़क किनारे सहायता|The driver calls a contracted service for breakdown towing under the policy|चालक वाहन खराब होने पर पॉलिसी की अनुबंधित टोइंग सेवा बुलाता है
Endorsement|पृष्ठांकन|The insurer formally records a mid-term change to the vehicle policy|बीमाकर्ता वाहन पॉलिसी में अवधि के दौरान बदलाव को औपचारिक रूप से दर्ज करता है
Survey report|सर्वेक्षण रिपोर्ट|An appointed assessor documents the accident damage and repair estimate|नियुक्त सर्वेक्षक दुर्घटना की क्षति और मरम्मत का अनुमान दर्ज करता है
Salvage|अवशेष|Recoverable parts remain after the vehicle is assessed as a total loss|वाहन की पूर्ण हानि के आकलन के बाद उपयोग योग्य पुर्जे बचते हैं
L Life products / जीवन बीमा
Nomination|नामांकन|A policyholder designates a person to receive death proceeds|पॉलिसीधारक मृत्यु राशि पाने वाले व्यक्ति का नाम दर्ज करता है
Assignment|समनुदेशन|Policy rights are transferred to a lender as security|ऋण की सुरक्षा के लिए पॉलिसी अधिकार बैंक को सौंपे जाते हैं
Surrender|समर्पण|The owner ends cover voluntarily for an available exit value|धारक उपलब्ध निकास राशि लेकर पॉलिसी समाप्त करता है
Reduced paid-up cover|घटी हुई चुकता पॉलिसी|Eligible cover continues at a lower sum after premiums stop|प्रीमियम रुकने पर पात्र बीमा कम राशि के साथ चलता है
Grace period|अनुग्रह अवधि|Extra time after the premium due date is allowed for payment|नियत तारीख के बाद भुगतान के लिए अतिरिक्त समय मिलता है
Free look|फ्री लुक|After receiving the policy the buyer can review terms and return it under applicable rules|पॉलिसी मिलने पर खरीदार शर्तें देखकर नियमानुसार लौटा सकता है
Rider|राइडर|Optional accidental death benefit is attached to a base plan|मूल योजना में वैकल्पिक दुर्घटना मृत्यु लाभ जोड़ा जाता है
Deferred annuity|स्थगित वार्षिकी|Regular retirement payouts begin after an agreed waiting interval|तय अंतराल के बाद नियमित पेंशन भुगतान शुरू होते हैं
Money-back plan|मनी बैक योजना|Scheduled survival benefits are paid during the policy term|अवधि के दौरान जीवित रहने पर तय किस्तों में लाभ मिलता है
Participating policy|सहभागी पॉलिसी|The contract allows a share in declared surplus through bonuses|अनुबंध घोषित अधिशेष में बोनस के जरिए हिस्सा देता है
H Health cover / स्वास्थ्य बीमा
Waiting period|प्रतीक्षा अवधि|Specified illnesses become eligible only after a defined time|कुछ बीमारियाँ तय समय बीतने पर ही कवर होती हैं
Portability|पोर्टेबिलिटी|A customer transfers eligible continuity credits to another insurer|ग्राहक अर्जित निरंतरता लाभ दूसरे बीमाकर्ता को ले जाता है
Migration|माइग्रेशन|A customer changes products with the same insurer retaining eligible credits|ग्राहक उसी बीमाकर्ता की दूसरी योजना में पात्र लाभ बनाए रखता है
Day care treatment|डे केयर उपचार|Technology enables a covered procedure in under 24 hours that otherwise needs longer admission|तकनीक से लंबी भर्ती वाली प्रक्रिया 24 घंटे से कम में होती है
Pre-hospitalisation|भर्ती पूर्व खर्च|Related diagnostic tests occur before an eligible admission|पात्र भर्ती से पहले उससे संबंधित जाँच होती है
Post-hospitalisation|भर्ती के बाद का खर्च|Follow-up care relates to the same illness after discharge|छुट्टी के बाद उसी बीमारी का उपचार जारी है
Sub-limit|उप सीमा|A cataract claim has its own ceiling within overall cover|कुल कवर में मोतियाबिंद के लिए अलग अधिकतम सीमा है
Critical illness benefit|गंभीर बीमारी लाभ|A lump sum is triggered by a specified diagnosis meeting policy conditions|शर्तों के अनुसार गंभीर बीमारी की पुष्टि पर एकमुश्त राशि मिलती है
Reimbursement|प्रतिपूर्ति|The patient pays the bill first and later seeks repayment|मरीज पहले बिल भरता है फिर खर्च वापस मांगता है
Restoration|बीमा राशि की बहाली|Used cover is replenished subject to plan terms|योजना की शर्तों के अनुसार इस्तेमाल की गई राशि फिर उपलब्ध होती है
G General products / साधारण बीमा
Marine hull|समुद्री हल बीमा|A shipowner insures the vessel itself|जहाज मालिक स्वयं जहाज का बीमा करता है
Fidelity guarantee|निष्ठा गारंटी|An employer seeks protection from employee dishonesty|नियोक्ता कर्मचारी की बेईमानी से सुरक्षा चाहता है
Professional indemnity|पेशेवर दायित्व|A consultant seeks cover for liability from negligent advice|सलाहकार लापरवाही भरी सलाह से उत्पन्न देनदारी का कवर चाहता है
Public liability|सार्वजनिक दायित्व|A visitor sues a shop after slipping on its wet floor|गीले फर्श पर फिसलने के बाद ग्राहक दुकान पर दावा करता है
Product liability|उत्पाद दायित्व|A defective appliance injures a customer who sues the manufacturer|खराब उपकरण से घायल ग्राहक निर्माता से मुआवजा मांगता है
Business interruption|व्यवसाय अवरोध|An insured fire causes a shutdown and lost gross profit|बीमित आग से काम बंद होने पर सकल लाभ घटता है
Own damage|स्वयं के वाहन की क्षति|The insured car itself is damaged in a collision|टक्कर में स्वयं बीमित कार को नुकसान होता है
Home contents|घरेलू सामान|A resident wants to insure furniture inside the home|निवासी घर में रखे फर्नीचर का बीमा चाहता है
Crop insurance|फसल बीमा|A farmer seeks protection against eligible yield shortfall|किसान पात्र उपज कमी से सुरक्षा चाहता है
Travel insurance|यात्रा बीमा|A passenger wants cover for lost checked baggage abroad|यात्री विदेश में चेक इन सामान खोने का कवर चाहता है
A Customer service / ग्राहक सेवा
Needs analysis|जरूरत का आकलन|An adviser estimates family expenses and outstanding loans before suggesting cover|सलाहकार कवर सुझाने से पहले परिवार के खर्च और ऋण का अनुमान लगाता है
KYC|ग्राहक की पहचान|A firm verifies identity and address using permitted documents|कंपनी मान्य दस्तावेजों से पहचान और पता जाँचती है
Mis-selling|गलत बिक्री|A seller promises guaranteed returns on a market-linked fund without any guarantee|विक्रेता बिना गारंटी वाले बाजार आधारित फंड पर निश्चित लाभ का वादा करता है
Confidentiality|गोपनीयता|A customer file is restricted to authorised staff|ग्राहक की फाइल केवल अधिकृत कर्मचारियों को उपलब्ध है
Conflict of interest|हितों का टकराव|An adviser's personal financial incentive competes with client needs|सलाहकार का निजी आर्थिक लाभ ग्राहक की जरूरत से टकराता है
Benefit illustration|लाभ चित्रण|A table separates guaranteed benefits from assumed future values|तालिका में गारंटी वाले लाभ और अनुमानित मूल्य अलग दिखते हैं
Policy servicing|पॉलिसी सेवा|An agent helps update an address after issue|एजेंट जारी पॉलिसी में पता बदलने में मदद करता है
Grievance redressal|शिकायत निवारण|A complaint receives a tracking number and a formal response|शिकायत पर ट्रैकिंग नंबर और औपचारिक उत्तर मिलता है
Informed consent|सूचित सहमति|A buyer agrees after understanding exclusions and charges|खरीदार अपवर्जन और शुल्क समझकर सहमति देता है
Persistency|पॉलिसी निरंतरता|A firm measures how many issued policies remain in force over time|कंपनी मापती है कि समय के साथ कितनी पॉलिसियाँ चालू रहती हैं
K Documents and claims / दस्तावेज और दावे
Policy schedule|पॉलिसी अनुसूची|A personalised page lists the insured name, period and cover amount|व्यक्तिगत पृष्ठ पर बीमित का नाम अवधि और राशि दर्ज हैं
Endorsement|पृष्ठांकन|A written amendment changes an existing contract|लिखित संशोधन मौजूदा अनुबंध बदलता है
Premium receipt|प्रीमियम रसीद|The insurer acknowledges a premium payment|बीमाकर्ता प्रीमियम मिलने की पुष्टि करता है
Discharge summary|डिस्चार्ज सारांश|A hospital records diagnosis and care on release|अस्पताल छुट्टी के समय निदान और उपचार दर्ज करता है
Survey report|सर्वे रिपोर्ट|An assessor documents the cause and extent of damage|मूल्यांकनकर्ता क्षति का कारण और मात्रा दर्ज करता है
Repudiation|दावा अस्वीकृति|An insurer formally rejects a claim giving reasons|बीमाकर्ता कारण देकर औपचारिक रूप से दावा खारिज करता है
Salvage|अवशेष मूल्य|Damaged goods retain some resale value after a loss|क्षतिग्रस्त सामान का कुछ पुनर्विक्रय मूल्य बचता है
Mitigation|हानि सीमित करना|After a leak the owner moves stock to a dry area|रिसाव के बाद मालिक सामान सूखी जगह रखता है
Pre-authorisation|पूर्व स्वीकृति|A hospital seeks approval before planned cashless surgery|अस्पताल नियोजित कैशलेस ऑपरेशन से पहले मंजूरी मांगता है
Claim reserve|दावा प्रावधान|The insurer sets aside an estimate for unpaid claims|बीमाकर्ता लंबित दावों के अनुमान के लिए प्रावधान करता है
R Institutions / संस्थाएँ
IRDAI|आईआरडीएआई|Supervises insurers and protects policyholder interests in India|भारत में बीमाकर्ताओं की निगरानी और पॉलिसीधारकों के हितों की रक्षा
SEBI|सेबी|Regulates securities markets in India|भारत में प्रतिभूति बाजार का नियमन
RBI|आरबीआई|Conducts India's monetary policy and supervises banks|भारत की मौद्रिक नीति और बैंकों की निगरानी
PFRDA|पीएफआरडीए|Regulates the National Pension System|राष्ट्रीय पेंशन प्रणाली का नियमन
DICGC|डीआईसीजीसी|Provides deposit insurance for eligible bank deposits|पात्र बैंक जमाओं का बीमा
NABARD|नाबार्ड|Apex development bank focused on agriculture and rural development|कृषि और ग्रामीण विकास के लिए शीर्ष विकास बैंक
SIDBI|सिडबी|Development finance institution focused on micro, small and medium enterprises|सूक्ष्म लघु और मध्यम उद्यमों पर केंद्रित विकास वित्त संस्था
ECGC|ईसीजीसी|Specialises in export credit insurance for Indian exporters|भारतीय निर्यातकों के लिए निर्यात ऋण बीमा में विशेषज्ञता
Insurance Ombudsman|बीमा लोकपाल|Hears eligible individual insurance complaints through an alternative dispute resolution process|वैकल्पिक विवाद प्रक्रिया में पात्र व्यक्तिगत बीमा शिकायतों की सुनवाई
GIC Re|जीआईसी री|Indian national reinsurer headquartered in Mumbai|मुंबई मुख्यालय वाला भारतीय राष्ट्रीय पुनर्बीमाकर्ता
M Management / प्रबंधन
Planning|नियोजन|Managers set objectives and decide future actions|प्रबंधक लक्ष्य और भविष्य के कार्य तय करते हैं
Organising|संगठन|Activities are grouped into departments with defined roles|गतिविधियाँ तय भूमिकाओं वाले विभागों में बाँटी जाती हैं
Staffing|कार्मिक व्यवस्था|The firm recruits and selects employees to fill posts|कंपनी पदों के लिए कर्मचारी भर्ती और चयन करती है
Controlling|नियंत्रण|Results are compared with targets and deviations corrected|परिणामों की लक्ष्य से तुलना कर विचलन सुधारे जाते हैं
Delegation|अधिकार प्रत्यायोजन|A manager authorises a subordinate to decide specified cases|प्रबंधक अधीनस्थ को तय मामलों में निर्णय का अधिकार देता है
Span of control|नियंत्रण का विस्तार|Counts direct reports under one manager|एक प्रबंधक को सीधे रिपोर्ट करने वालों की संख्या
Unity of command|आदेश की एकता|Each employee takes orders from one immediate superior|प्रत्येक कर्मचारी एक प्रत्यक्ष अधिकारी से निर्देश लेता है
Upward communication|ऊर्ध्वगामी संचार|Branch staff send feedback to senior leadership|शाखा कर्मचारी वरिष्ठ नेतृत्व को प्रतिक्रिया भेजते हैं
Horizontal communication|क्षैतिज संचार|Peer department heads exchange information|समान स्तर के विभाग प्रमुख सूचना साझा करते हैं
Participative leadership|सहभागी नेतृत्व|A leader involves team members in decision making|प्रमुख निर्णय में टीम के सदस्यों को शामिल करता है
E Economics / अर्थशास्त्र
Opportunity cost|अवसर लागत|Value of the best alternative forgone|छोड़े गए सर्वोत्तम विकल्प का मूल्य
Fiscal deficit|राजकोषीय घाटा|Government expenditure less total receipts excluding borrowing|सरकारी खर्च में से उधारी रहित कुल प्राप्तियाँ घटाने पर बची राशि
Repo rate|रेपो दर|Rate for RBI liquidity to banks under a repurchase agreement|पुनर्खरीद समझौते में आरबीआई से बैंकों को मिलने वाली नकदी की दर
CRR|नकद आरक्षित अनुपात|Required share of bank NDTL held as cash with RBI|बैंक की एनडीटीएल का आरबीआई के पास नकद रखा अनिवार्य हिस्सा
Depreciation of currency|मुद्रा मूल्यह्रास|Market movement raises the rupee cost of a US dollar|बाजार में एक डॉलर खरीदने की रुपये में लागत बढ़ती है
Disinflation|महँगाई की गति में कमी|Annual inflation drops from 7% to 4% while prices keep rising|कीमतें बढ़ती हैं पर वार्षिक महँगाई 7% से 4% होती है
Stagflation|मुद्रास्फीतिजनित मंदी|High inflation coincides with stagnant output and high unemployment|ऊँची महँगाई के साथ स्थिर उत्पादन और अधिक बेरोजगारी
Monopoly|एकाधिकार|A market has one seller and no close substitute|बाजार में एक विक्रेता और कोई निकट विकल्प नहीं
Price elasticity of demand|मांग की कीमत लोच|Measures percentage quantity response to a percentage price change|कीमत में प्रतिशत बदलाव पर मांग की प्रतिशत प्रतिक्रिया मापता है
Financial inclusion|वित्तीय समावेशन|Affordable financial services reach underserved households|वंचित परिवारों तक सस्ती वित्तीय सेवाएँ पहुँचती हैं
F Finance / वित्त
Credit risk|ऋण जोखिम|A bond issuer may default on payments|बॉन्ड जारीकर्ता भुगतान में चूक कर सकता है
Interest rate risk|ब्याज दर जोखिम|A rate increase reduces the market value of fixed-rate bonds|दर बढ़ने से स्थिर ब्याज वाले बॉन्ड का बाजार मूल्य घटता है
Liquidity risk|तरलता जोखिम|Assets cannot be sold quickly without a large discount|भारी छूट के बिना संपत्ति तुरंत नहीं बिकती
Operational risk|परिचालन जोखिम|A processing error leads to duplicate payment|प्रक्रिया में गलती से दो बार भुगतान होता है
Duration|अवधि माप|Macaulay's measure of weighted average time to receive bond cash flows|बॉन्ड नकद प्रवाह पाने का मैकॉले भारित औसत समय
Net present value|शुद्ध वर्तमान मूल्य|Discounted inflows minus discounted outflows|बट्टाकृत आवक घटा बट्टाकृत जावक
Asset liability management|परिसंपत्ति देयता प्रबंधन|An insurer matches investment cash flows to expected claim payments|बीमाकर्ता निवेश प्रवाह और संभावित दावा भुगतान का मेल करता है
Dividend|लाभांश|A company distributes part of earnings to shareholders|कंपनी आय का हिस्सा शेयरधारकों में बाँटती है
Working capital|कार्यशील पूँजी|Current assets less current liabilities|चालू संपत्ति घटा चालू देनदारियाँ
Market capitalisation|बाजार पूँजीकरण|Share price multiplied by outstanding shares|शेयर मूल्य गुणा कुल बकाया शेयर
U Underwriting / जोखिम मूल्यांकन
Mortality table|मृत्यु सारणी|Shows estimated death probabilities at different ages|विभिन्न आयु में मृत्यु की अनुमानित संभावना दिखाती है
Morbidity|रुग्णता|Concerns the occurrence of illness in a population|जनसंख्या में बीमारी होने से संबंधित है
Financial underwriting|वित्तीय जोखिम मूल्यांकन|Requested life cover is compared with applicant income|माँगे गए जीवन कवर की तुलना आय से होती है
Occupational risk|व्यावसायिक जोखिम|Underground work affects assessment of an applicant|भूमिगत काम आवेदक के आकलन को प्रभावित करता है
Standard acceptance|मानक स्वीकृति|A proposal is accepted at ordinary rates with normal terms|प्रस्ताव सामान्य दर और शर्तों पर मंजूर होता है
Postponement|निर्णय स्थगन|A decision is deferred until recovery after surgery|सर्जरी के बाद ठीक होने तक निर्णय टलता है
Declinature|प्रस्ताव अस्वीकृति|The insurer refuses the proposed risk|बीमाकर्ता प्रस्तावित जोखिम स्वीकार नहीं करता
Accumulation risk|जोखिम संकेंद्रण|A single flood may affect many properties in one portfolio|एक बाढ़ पोर्टफोलियो की कई संपत्तियों को प्रभावित कर सकती है
Experience rating|अनुभव आधारित दर|A group's past claims influence its renewal price|समूह के पुराने दावे नवीनीकरण की कीमत को प्रभावित करते हैं
Adverse selection|प्रतिकूल चयन|People aware of higher private risk disproportionately seek insurance|अपने ऊँचे जोखिम से परिचित लोग अधिक अनुपात में कवर लेते हैं
B Reinsurance / पुनर्बीमा
Quota share|कोटा शेयर|The same fixed percentage is ceded on every risk within scope|दायरे के हर जोखिम में एक तय प्रतिशत सौंपा जाता है
Surplus treaty|अधिशेष संधि|The proportional share varies with sum insured above a retained line|रखी गई लाइन से ऊपर बीमा राशि के अनुसार आनुपातिक हिस्सा बदलता है
Per-risk excess of loss|प्रति जोखिम अतिरिक्त हानि|A layer responds above a threshold for one individual risk loss|एक जोखिम की हानि तय सीमा पार करने पर परत भुगतान करती है
Catastrophe excess of loss|आपदा अतिरिक्त हानि|Losses are aggregated for one catastrophic event before applying the layer|एक आपदा की हानियाँ जोड़कर परत लागू होती है
Stop loss treaty|स्टॉप लॉस संधि|Annual aggregate portfolio losses above a threshold trigger protection|पोर्टफोलियो की वार्षिक कुल हानि सीमा पार करने पर सुरक्षा मिलती है
Retrocession|पुनः पुनर्बीमा|A reinsurer transfers accepted business to another reinsurer|पुनर्बीमाकर्ता स्वीकृत जोखिम दूसरे पुनर्बीमाकर्ता को देता है
Cedant|समर्पक बीमाकर्ता|The party transferring part of its risk under reinsurance|पुनर्बीमा में अपना जोखिम सौंपने वाला पक्ष
Ceding commission|समर्पण कमीशन|A reinsurer compensates the transferring insurer for acquisition expenses|पुनर्बीमाकर्ता मूल बीमाकर्ता को व्यवसाय प्राप्ति खर्च की भरपाई देता है
Bordereau|बोर्डरो|A periodic listing of ceded risks or claims is exchanged|सौंपे गए जोखिमों या दावों की आवधिक सूची साझा होती है
Reinstatement|सीमा बहाली|Treaty capacity is restored after a loss exhausts a layer|हानि से परत समाप्त होने पर संधि क्षमता फिर मिलती है`.split('\n')){
if(row[1]===' '){unit=row[0];modules[unit]=[];topics[unit]=row.slice(2);continue}
modules[unit].push(row.split('|'))
}
topics.Q='Arithmetic / अंकगणित';topics.D='Reasoning / तर्कशक्ति'
function calc(k,n){
const a=10+n,b=3+n%6,c=a+b
const rows=k==='D'?[
['Next term / अगला पद',a+','+c+','+(c+b),c+2*b,'Add / जोड़ें '+b],
['Next term / अगला पद',a+','+2*a+','+4*a,8*a,'Double / दोगुना'],
['Odd numbers from 1 through / 1 से यहाँ तक विषम संख्याओं की गिनती',2*a,a,'Half the even endpoint / अंतिम सम संख्या का आधा'],
['Rank from bottom / नीचे से स्थान','Total / कुल '+c+', Top rank / ऊपर से '+b,a+1,'Total − rank + 1 / कुल − स्थान + 1'],
['Distance north after walking / उत्तर दिशा में शेष दूरी',c+' km N (उत्तर), '+b+' km S (दक्षिण)',a,'Subtract opposite distances / विपरीत दूरियाँ घटाएँ'],
['People between ranks / दो स्थानों के बीच लोग',b+' & '+c,a-1,'Difference minus one / अंतर से एक कम'],
['Missing number / लुप्त पद',a+', ?, '+(a+6)+', '+(a+9),a+3,'Add 3 / तीन जोड़ें'],
['Age after '+b+' years / '+b+' साल बाद उम्र','Now / अभी '+a,c,'Add years / वर्ष जोड़ें'],
['Pairs in a round robin / प्रत्येक जोड़ी का एक मैच',b+' teams / टीमें',b*(b-1)/2,'n × (n − 1) ÷ 2'],
['Next term / अगला पद',a+','+(a+1)+','+(a+3)+','+(a+6),a+10,'+1, +2, +3, +4']
]:[
['Claim after deductible / कटौती के बाद दावा','₹'+c*1000+' − ₹'+b*1000,a*1000,'Loss − deductible / हानि − कटौती'],
['20% co-pay / मरीज का 20% हिस्सा','₹'+a*500,a*100,'Bill × 0.2 / बिल × 0.2'],
['Annual premium / सालाना प्रीमियम','₹'+a*100+' monthly / मासिक',a*1200,'12 × monthly / मासिक × 12'],
['Loss ratio % / हानि अनुपात %','Claims / दावे ₹'+a*100+', earned premium / अर्जित प्रीमियम ₹10000',a,'Claims ÷ earned premium × 100 / दावे ÷ अर्जित प्रीमियम × 100'],
['Combined ratio % / संयुक्त अनुपात %','Loss / हानि 65%, expense / व्यय '+a+'%',65+a,'Add both ratios / दोनों अनुपात जोड़ें'],
['50% cession, retained loss / 50% हस्तांतरण के बाद शेष हानि','₹'+a*2000,a*1000,'Half / आधा'],
['Compound amount / चक्रवृद्धि सहित राशि','₹'+a*100+' @ 10%, 2 years / वर्ष, annual / वार्षिक',a*121,'Principal × 1.1² / मूलधन × 1.1²'],
['Expected loss / अपेक्षित हानि',a+'% chance / संभावना × ₹5000',a*50,'Probability × loss / संभावना × हानि'],
['Price after 15% discount / 15% छूट के बाद कीमत','₹'+a*100,a*85,'85% remains / 85% शेष'],
['Average / औसत',a+', '+c+', '+(c+b),c,'Sum ÷ 3 / योग ÷ 3']]
return rows.map(([q,v,r,e],i)=>{let d=r>=1000?100:1;return [q+' — '+v,...[r,r-d,r+d,r+2*d].map(String),e]})
}
function drills(k,n,hi){
if(!modules[k])return calc(k,n)
let entries=modules[k],h=+hi
return entries.map(([en,hn,eg,hg],i)=>{
let others=shuffle(entries.filter((_,j)=>j!==i)).slice(0,3)
return [(hi?'सही विकल्प चुनें — ':'Identify the best match — ')+(hi?hg:eg),hi?hn:en,...others.map(x=>x[h]),(hi?hn:en)+' — '+(hi?hg:eg)]
})
}
function tracks(i){
let t=exams[i][3]
return [...new Set(t.replace('V','')+(i<3?'AUKR'+(i===1?'':'H'):i===3?'MHLGB':i<18?'FMCK':'CAKR'))]
}
function sets(i){
if (exams[i][3] === "comprehensive") return Array.from({length:16}, (_,paper) => ({paper, name:"Mock Test " + (paper + 1), long:true}))
let old=exams[i][3].match(/../g).map(pair=>({name:pair.split('').map(k=>topics[k].split(' / ')[0]).join(' & '),pair}))
return [...old,...tracks(i).map(k=>({name:topics[k],k})),{name:'Mixed practice / मिश्रित अभ्यास',long:true},...additions(i)]
}
// Use a repeatable selection in both languages; rotate scenarios across papers.
function comprehensivePaper(paper, hi) {
  const rows = []
  for (const [group, key] of [...'LTGCAKU'].entries()) {
    const entries = modules[key]
    const count = [9, 9, 8, 6, 6, 6, 6][group]
    for (let slot = 0; slot < count; slot++) {
      const offset = (paper * (group % 2 ? 7 : 3) + slot + group) % entries.length
      const entry = entries[offset]
      const reverse = (paper + slot + group) % 3 === 0
      const answer = Number(hi) + (reverse ? 2 : 0)
      const prompt = entry[reverse ? Number(hi) : Number(hi) + 2]
      const instruction = reverse
        ? (hi ? 'कौन सा उदाहरण सही है?' : 'Which example illustrates this term?')
        : (hi ? 'सही अवधारणा चुनें।' : 'Which concept applies?')
      const distractors = [1, 4, 7].map(step => entries[(offset + step) % entries.length][answer])
      rows.push([topics[key].split(' / ')[Number(hi)] + ' · ' + instruction + ' ' + prompt, entry[answer], ...distractors,
        entry[Number(hi)] + ' — ' + entry[Number(hi) + 2]])
    }
  }
  return rows
}
function build(i,s,hi){
if(s.paper != null)return comprehensivePaper(s.paper,hi)
if(s.full)return simulation()
if(s.extra!=null)return sections[names[s.extra]].slice()
if(s.apt!=null)return aptitude(i)[s.apt]
if(s.pair)return [...s.pair].flatMap(k=>bank[k]||quant(i))
if(s.k)return drills(s.k,i,hi)
const pools=tracks(i).map(k=>shuffle(drills(k,i,hi)))
return Array.from({length:50},(_,j)=>pools[j%pools.length].pop())
}
