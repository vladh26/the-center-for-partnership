import { useState } from "react";

const T = {
  en: {
    nav: {
      home: "Home",
      center: "The Center",
      history: "History",
      structure: "Structure",
      team: "Team",
      partners: "Partners",
      mission: "Mission & Values",
      activities: "Areas of Activity",
      consultations: "Consultations",
      "family-events": "Family Events",
      resources: "Resources",
      articles: "Articles",
      materials: "Methodological Materials",
      webinars: "Webinars",
      tips: "Psychologist's Tips",
      news: "News",
      events: "Events",
      join: "Join Us!",
    },
    home: {
      tagline: "Kremenchuk Humanitarian and Technology Academy",
      title: "Center for Pedagogical\n(Parental) Partnership",
      subtitle:
        "Creating conditions for the preschool development of children through cooperative educational activities and pedagogical partnership.",
      btnHistory: "Our History",
      btnJoin: "Join Us",
      stats: [
        { value: "2022", label: "Founded" },
        { value: "3+", label: "Years of work" },
        { value: "150+", label: "Children helped" },
        { value: "2", label: "Active centers" },
      ],
      goalTitle: "Our Goal",
      goalText:
        "To create conditions for the preschool development of children through cooperative educational activities, pedagogical partnership, and the realization of parents' rights to participate in the management of the educational process.",
      goalBtn: "Mission & Values \u2192",
      centersTitle: "Our Centers",
      centers: [
        {
          year: "2022",
          name: 'Recovery Center "Bringing Back to Life"',
          desc: "Support for displaced children aged 2\u201315",
          id: "history",
        },
        {
          year: "2024",
          name: 'Center "Mr. Leader"',
          desc: "Education and care for preschool children",
          id: "history",
        },
      ],
      principlesTitle: "Principles of Pedagogical Partnership",
      principles: [
        { icon: "\uD83E\uDD1D", title: "Mutual Respect" },
        { icon: "\uD83E\uDEB6", title: "Trust" },
        { icon: "\u2696\uFE0F", title: "Equality of Parties" },
        { icon: "\uD83D\uDE4C", title: "Voluntary Participation" },
        { icon: "\uD83D\uDCA1", title: "Responsibility" },
        { icon: "\uD83C\uDF10", title: "Openness & Transparency" },
        { icon: "\uD83D\uDC76", title: "Best Interests of the Child" },
      ],
      newsDate: "Latest News \u00B7 October 2025",
      newsTitle: "\uD83C\uDF0D International Cooperation with PCPI (USA)",
      newsText:
        "A productive online meeting took place with Parent Cooperative Preschools International (PCPI, USA), discussing the creation of cooperative kindergartens in Ukraine.",
      readMore: "Read more \u2192",
    },
    history: {
      pageTitle: "History of the Center",
      subtitle: "The Center",
      timeline: [
        {
          year: "Apr 2022",
          label: 'Recovery Center "Bringing Back to Life" founded',
          color: "#e74c3c",
        },
        {
          year: "Oct 2024",
          label: 'Center "Mr. Leader" opened',
          color: "#f39c12",
        },
        {
          year: "Oct 2025",
          label: "International meeting with PCPI (USA)",
          color: "#1a8a6e",
        },
        {
          year: "Mar 2026",
          label: "PCPI Annual Conference, California",
          color: "#1a5276",
        },
      ],
      center1Title: 'Recovery Center "Bringing Back to Life"',
      center1Slogan: "Fun, comfortable, safe, and meaningful!",
      center1p1:
        "The full-scale war in Ukraine fundamentally changed the living conditions of Ukrainian families, especially those forced to leave their homes. Preschool educational institutions took on a new, expanded role \u2014 spaces of safety, stability, recovery, and child development.",
      center1p2:
        "After the start of the full-scale war, the Recovery Center was established at the dormitory of the Kremenchuk Humanitarian and Technology Academy for children aged 2 to 15. Its activities were aimed at providing psycho-emotional support, organizing leisure, and gradually socializing children in conditions of stress and forced displacement.",
      challengesTitle: "\uD83D\uDCAA Challenges",
      challenges: [
        "Setting up a safe and comfortable space",
        "Group enrollment",
        "Direction of activities",
        "Working with a changing group of children",
        "Building a pedagogical team",
        "Project administration",
        "Providing necessary resources",
        "Quality indicators",
      ],
      teamTitle: "\uD83E\uDD17 Pedagogical Team",
      team: [
        "Coordinator",
        "Manager",
        "2 Administrators",
        "14 Camp Counselors",
        "Invited Specialists",
      ],
      center2Title: 'Center "Mr. Leader" (opened October 3, 2024)',
      prereqTitle: "\uD83D\uDCA1 Prerequisites",
      prereqs: [
        "Diverse life experiences of children",
        "Increased demand for psychological safety",
        "Social responsibility of the institution",
      ],
      uniqueTitle: "\u2B50 Uniqueness",
      unique: [
        "Focus on leadership from preschool age",
        "Combining education and care",
        "Partnership as a value, not a formality",
        "Individual support for each child",
      ],
      resultsTitle: "\uD83D\uDCCC Results of the Model",
      results: [
        "Successful adaptation of IDP children to new educational environment",
        "Reduction of anxiety levels and increased emotional stability",
        "Building trust between child and educator",
        "Active involvement of parents in the educational process",
        "Creation of safe, inclusive, and supportive environment",
        "Improvement in quality of educational services",
      ],
      intlTitle: "\uD83C\uDF0D International Cooperation \u2014 October 2025",
      intlp:
        "On October 27, 2025, a highly productive online meeting took place between the Kremenchuk Humanitarian and Technology Academy and Parent Cooperative Preschools International (PCPI, USA). The topic was the creation of cooperative kindergartens in Ukraine.",
      delegatesTitle: "American representatives:",
      delegates: [
        "Dianna Rose \u2014 President of PCPI, instructor at Hunters Woods Cooperative Preschool (Virginia, USA)",
        "Nancy Renner \u2014 Vice President of Administration, director with 20+ years experience",
      ],
      q1: "\uD83D\uDCAC The foundation of success is trust, mutual respect, and a willingness to act together.",
      q2: "\uD83D\uDCA1 Flexibility, self-funding, and the power of community make cooperatives resilient even without government support.",
      q3: "\uD83C\uDF89 Ukrainian partners were invited to the PCPI Annual Conference \u2014 March 6\u20137, 2026 in California.",
    },
    mission: {
      pageTitle: "Mission & Values",
      goalTitle: "Our Goal",
      goalText:
        "To create conditions for the preschool development of children through cooperative educational activities, pedagogical partnership, and the realization of parents' rights to participate in the management of the educational process.",
      activitiesTitle: "Areas of Activity",
      activities: [
        "Organization of educational activities for preschool-age children",
        "Support for short-stay groups",
        "Development of individual educational trajectories",
        "Inclusive education",
        "Trainings and seminars for parents and educators",
        "Volunteer engagement and partnerships with civic organizations",
        "Grant-based and economic activities to fulfill the Center's mission",
        "Development of parental self-governance",
      ],
      principlesTitle: "Principles of Pedagogical Partnership",
      principles: [
        { icon: "\uD83E\uDD1D", title: "Mutual respect" },
        { icon: "\uD83E\uDEB6", title: "Trust" },
        { icon: "\u2696\uFE0F", title: "Equality of parties" },
        { icon: "\uD83D\uDE4C", title: "Voluntary participation" },
        { icon: "\uD83D\uDCA1", title: "Responsibility" },
        { icon: "\uD83C\uDF10", title: "Openness & transparency" },
        { icon: "\uD83D\uDC76", title: "Best interests of the child" },
      ],
    },
    join: {
      pageTitle: "Join Us!",
      cardTitle: "Get Involved",
      cardText:
        "We welcome parents, educators, volunteers, and partners who share our values of cooperation, trust, and child-centered education.",
      roles: [
        {
          icon: "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67",
          role: "Parent",
          desc: "Participate in educational governance and activities",
        },
        {
          icon: "\uD83D\uDC69\u200D\uD83C\uDFEB",
          role: "Educator",
          desc: "Join our teaching and mentoring team",
        },
        {
          icon: "\uD83D\uDE4B",
          role: "Volunteer",
          desc: "Help organize events and support children",
        },
        {
          icon: "\uD83C\uDFE2",
          role: "Partner",
          desc: "Collaborate on programs and grants",
        },
      ],
    },
    footer: {
      name: "Center for Partnership",
      org: "Kremenchuk Humanitarian and Technology Academy",
      links: "Quick Links",
      intlTitle: "International",
      intlText:
        "Partner of Parent Cooperative Preschools International (PCPI, USA)",
      copy: "\u00A9 2025 Center for Pedagogical (Parental) Partnership \u00B7 Kremenchuk Humanitarian and Technology Academy",
    },
    comingSoon: "Content coming soon. Check back later!",
    backHome: "Back to Home",
  },
  ua: {
    nav: {
      home: "\u0413\u043e\u043b\u043e\u0432\u043d\u0430",
      center: "\u0426\u0435\u043d\u0442\u0440",
      history:
        "\u0406\u0441\u0442\u043e\u0440\u0456\u044f \u0446\u0435\u043d\u0442\u0440\u0443",
      structure:
        "\u0421\u0442\u0440\u0443\u043a\u0442\u0443\u0440\u0430 \u0446\u0435\u043d\u0442\u0440\u0443",
      team: "\u041a\u043e\u043c\u0430\u043d\u0434\u0430",
      partners: "\u041f\u0430\u0440\u0442\u043d\u0435\u0440\u0438",
      mission:
        "\u041c\u0456\u0441\u0456\u044f \u0442\u0430 \u0446\u0456\u043d\u043d\u043e\u0441\u0442\u0456",
      activities:
        "\u041d\u0430\u043f\u0440\u044f\u043c\u0438 \u0434\u0456\u044f\u043b\u044c\u043d\u043e\u0441\u0442\u0456",
      consultations:
        "\u041a\u043e\u043d\u0441\u0443\u043b\u044c\u0442\u0430\u0446\u0456\u0457",
      "family-events":
        "\u0421\u0456\u043c\u0435\u0439\u043d\u0456 \u0437\u0430\u0445\u043e\u0434\u0438",
      resources: "\u0420\u0435\u0441\u0443\u0440\u0441\u0438",
      articles: "\u0421\u0442\u0430\u0442\u0442\u0456",
      materials:
        "\u041c\u0435\u0442\u043e\u0434\u0438\u0447\u043d\u0456 \u043c\u0430\u0442\u0435\u0440\u0456\u0430\u043b\u0438",
      webinars: "\u0412\u0435\u0431\u0456\u043d\u0430\u0440\u0438",
      tips: "\u041f\u043e\u0440\u0430\u0434\u0438 \u0432\u0456\u0434 \u043f\u0441\u0438\u0445\u043e\u043b\u043e\u0433\u0430",
      news: "\u041d\u043e\u0432\u0438\u043d\u0438",
      events:
        "\u041f\u043e\u0434\u0456\u0457/\u0437\u0430\u0445\u043e\u0434\u0438",
      join: "\u041f\u0440\u0438\u0454\u0434\u043d\u0443\u0439\u0442\u0435\u0441\u044f!",
    },
    home: {
      tagline:
        "\u041a\u0440\u0435\u043c\u0435\u043d\u0447\u0443\u0446\u044c\u043a\u0430 \u0433\u0443\u043c\u0430\u043d\u0456\u0442\u0430\u0440\u043d\u043e-\u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0456\u0447\u043d\u0430 \u0430\u043a\u0430\u0434\u0435\u043c\u0456\u044f",
      title:
        "\u0426\u0435\u043d\u0442\u0440 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u043e\u0433\u043e\n(\u0431\u0430\u0442\u044c\u043a\u0456\u0432\u0441\u044c\u043a\u043e\u0433\u043e) \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u0430",
      subtitle:
        "\u0421\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u0443\u043c\u043e\u0432 \u0434\u043b\u044f \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u043e\u0433\u043e \u0440\u043e\u0437\u0432\u0438\u0442\u043a\u0443 \u0434\u0456\u0442\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u0443 \u043e\u0441\u0432\u0456\u0442\u043d\u044e \u0434\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c \u0442\u0430 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u0435 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u043e.",
      btnHistory:
        "\u041d\u0430\u0448\u0430 \u0456\u0441\u0442\u043e\u0440\u0456\u044f",
      btnJoin:
        "\u041f\u0440\u0438\u0454\u0434\u043d\u0430\u0442\u0438\u0441\u044c",
      stats: [
        {
          value: "2022",
          label:
            "\u0420\u0456\u043a \u0437\u0430\u0441\u043d\u0443\u0432\u0430\u043d\u043d\u044f",
        },
        {
          value: "3+",
          label:
            "\u0420\u043e\u043a\u0438 \u0440\u043e\u0431\u043e\u0442\u0438",
        },
        {
          value: "150+",
          label:
            "\u0414\u0456\u0442\u0435\u0439 \u043e\u0445\u043e\u043f\u043b\u0435\u043d\u043e",
        },
        {
          value: "2",
          label:
            "\u0410\u043a\u0442\u0438\u0432\u043d\u0438\u0445 \u0446\u0435\u043d\u0442\u0440\u0438",
        },
      ],
      goalTitle: "\u041c\u0435\u0442\u0430",
      goalText:
        "\u0421\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u0443\u043c\u043e\u0432 \u0434\u043b\u044f \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u043e\u0433\u043e \u0440\u043e\u0437\u0432\u0438\u0442\u043a\u0443 \u0434\u0456\u0442\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u0443 \u043e\u0441\u0432\u0456\u0442\u043d\u044e \u0434\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c, \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u0435 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u043e \u0442\u0430 \u0440\u0435\u0430\u043b\u0456\u0437\u0430\u0446\u0456\u044e \u043f\u0440\u0430\u0432 \u0431\u0430\u0442\u044c\u043a\u0456\u0432 \u043d\u0430 \u0443\u0447\u0430\u0441\u0442\u044c \u0432 \u0443\u043f\u0440\u0430\u0432\u043b\u0456\u043d\u043d\u0456 \u043e\u0441\u0432\u0456\u0442\u043d\u0456\u043c \u043f\u0440\u043e\u0446\u0435\u0441\u043e\u043c.",
      goalBtn:
        "\u041c\u0456\u0441\u0456\u044f \u0442\u0430 \u0446\u0456\u043d\u043d\u043e\u0441\u0442\u0456 \u2192",
      centersTitle:
        "\u041d\u0430\u0448\u0456 \u0446\u0435\u043d\u0442\u0440\u0438",
      centers: [
        {
          year: "2022",
          name: "\u0426\u0435\u043d\u0442\u0440 \u0432\u0456\u0434\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044f \u00ab\u041f\u043e\u0432\u0435\u0440\u0442\u0430\u0454\u043c\u043e \u0443 \u0436\u0438\u0442\u0442\u044f\u00bb",
          desc: "\u041f\u0456\u0434\u0442\u0440\u0438\u043c\u043a\u0430 \u0434\u0456\u0442\u0435\u0439 \u0412\u041f\u041e \u0432\u0456\u043a\u043e\u043c 2\u201315 \u0440\u043e\u043a\u0456\u0432",
          id: "history",
        },
        {
          year: "2024",
          name: "\u0426\u0435\u043d\u0442\u0440 \u00abMr. Leader\u00bb",
          desc: "\u041e\u0441\u0432\u0456\u0442\u0430 \u0442\u0430 \u043f\u0456\u043a\u043b\u0443\u0432\u0430\u043d\u043d\u044f \u043f\u0440\u043e \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u044f\u0442",
          id: "history",
        },
      ],
      principlesTitle:
        "\u041f\u0440\u0438\u043d\u0446\u0438\u043f\u0438 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u043e\u0433\u043e \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u0430",
      principles: [
        {
          icon: "\uD83E\uDD1D",
          title:
            "\u0412\u0437\u0430\u0454\u043c\u043d\u0430 \u043f\u043e\u0432\u0430\u0433\u0430",
        },
        { icon: "\uD83E\uDEB6", title: "\u0414\u043e\u0432\u0456\u0440\u0430" },
        {
          icon: "\u2696\uFE0F",
          title:
            "\u0420\u0456\u0432\u043d\u0456\u0441\u0442\u044c \u0441\u0442\u043e\u0440\u043e\u043d",
        },
        {
          icon: "\uD83D\uDE4C",
          title:
            "\u0414\u043e\u0431\u0440\u043e\u0432\u0456\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83D\uDCA1",
          title:
            "\u0412\u0456\u0434\u043f\u043e\u0432\u0456\u0434\u0430\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83C\uDF10",
          title:
            "\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83D\uDC76",
          title:
            "\u0406\u043d\u0442\u0435\u0440\u0435\u0441\u0438 \u0434\u0438\u0442\u0438\u043d\u0438",
        },
      ],
      newsDate:
        "\u041e\u0441\u0442\u0430\u043d\u043d\u0456 \u043d\u043e\u0432\u0438\u043d\u0438 \u00b7 \u0416\u043e\u0432\u0442\u0435\u043d\u044c 2025",
      newsTitle:
        "\uD83C\uDF0D \u041c\u0456\u0436\u043d\u0430\u0440\u043e\u0434\u043d\u0430 \u0441\u043f\u0456\u0432\u043f\u0440\u0430\u0446\u044f \u0437 PCPI (\u0421\u0428\u0410)",
      newsText:
        "\u0412\u0456\u0434\u0431\u0443\u043b\u0430\u0441\u044f \u043f\u0440\u043e\u0434\u0443\u043a\u0442\u0438\u0432\u043d\u0430 \u043e\u043d\u043b\u0430\u0439\u043d-\u0437\u0443\u0441\u0442\u0440\u0456\u0447 \u0456\u0437 Parent Cooperative Preschools International (\u0421\u0428\u0410) \u0449\u043e\u0434\u043e \u0441\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u0438\u0445 \u0441\u0430\u0434\u043e\u043a\u043a\u0456\u0432 \u0432 \u0423\u043a\u0440\u0430\u0457\u043d\u0456.",
      readMore:
        "\u0427\u0438\u0442\u0430\u0442\u0438 \u0431\u0456\u043b\u044c\u0448\u0435 \u2192",
    },
    history: {
      pageTitle:
        "\u0406\u0441\u0442\u043e\u0440\u0456\u044f \u0446\u0435\u043d\u0442\u0440\u0443",
      subtitle: "\u0426\u0435\u043d\u0442\u0440",
      timeline: [
        {
          year: "\u041a\u0432\u0456\u0442. 2022",
          label:
            "\u0417\u0430\u0441\u043d\u0443\u0432\u0430\u043d\u043d\u044f \u0446\u0435\u043d\u0442\u0440\u0443 \u00ab\u041f\u043e\u0432\u0435\u0440\u0442\u0430\u0454\u043c\u043e \u0443 \u0436\u0438\u0442\u0442\u044f\u00bb",
          color: "#e74c3c",
        },
        {
          year: "\u0416\u043e\u0432\u0442. 2024",
          label:
            "\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u0442\u044f \u0446\u0435\u043d\u0442\u0440\u0443 \u00abMr. Leader\u00bb",
          color: "#f39c12",
        },
        {
          year: "\u0416\u043e\u0432\u0442. 2025",
          label:
            "\u041e\u043d\u043b\u0430\u0439\u043d-\u0437\u0443\u0441\u0442\u0440\u0456\u0447 \u0456\u0437 PCPI (\u0421\u0428\u0410)",
          color: "#1a8a6e",
        },
        {
          year: "\u0411\u0435\u0440. 2026",
          label:
            "\u041a\u043e\u043d\u0444\u0435\u0440\u0435\u043d\u0446\u0456\u044f PCPI, \u041a\u0430\u043b\u0456\u0444\u043e\u0440\u043d\u0456\u044f",
          color: "#1a5276",
        },
      ],
      center1Title:
        "\u0426\u0435\u043d\u0442\u0440 \u0432\u0456\u0434\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044f \u00ab\u041f\u043e\u0432\u0435\u0440\u0442\u0430\u0454\u043c\u043e \u0443 \u0436\u0438\u0442\u0442\u044f\u00bb",
      center1Slogan:
        "\u0426\u0456\u043a\u0430\u0432\u043e, \u043a\u043e\u043c\u0444\u043e\u0440\u0442\u043d\u043e, \u0431\u0435\u0437\u043f\u0435\u0447\u043d\u043e, \u043a\u043e\u0440\u0438\u0441\u043d\u043e!",
      center1p1:
        "\u041f\u043e\u0432\u043d\u043e\u043c\u0430\u0441\u0448\u0442\u0430\u0431\u043d\u0430 \u0432\u0456\u0439\u043d\u0430 \u0432 \u0423\u043a\u0440\u0430\u0457\u043d\u0456 \u0434\u043e\u043a\u043e\u0440\u0456\u043d\u043d\u043e \u0437\u043c\u0456\u043d\u0438\u043b\u0430 \u0443\u043c\u043e\u0432\u0438 \u0436\u0438\u0442\u0442\u044f \u0443\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0438\u0445 \u0440\u043e\u0434\u0438\u043d, \u043e\u0441\u043e\u0431\u043b\u0438\u0432\u043e \u0442\u0438\u0445, \u044f\u043a\u0456 \u0431\u0443\u043b\u0438 \u0437\u043c\u0443\u0448\u0435\u043d\u0456 \u043f\u043e\u043a\u0438\u043d\u0443\u0442\u0438 \u0441\u0432\u043e\u0457 \u0434\u043e\u043c\u0456\u0432\u043a\u0438. \u0417\u0430\u043a\u043b\u0430\u0434\u0438 \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u043e\u0457 \u043e\u0441\u0432\u0456\u0442\u0438 \u0441\u0442\u0430\u043b\u0438 \u043f\u0440\u043e\u0441\u0442\u043e\u0440\u043e\u043c \u0431\u0435\u0437\u043f\u0435\u043a\u0438, \u0441\u0442\u0430\u0431\u0456\u043b\u044c\u043d\u043e\u0441\u0442\u0456 \u0442\u0430 \u0440\u043e\u0437\u0432\u0438\u0442\u043a\u0443.",
      center1p2:
        "\u041f\u0456\u0441\u043b\u044f \u043f\u043e\u0447\u0430\u0442\u043a\u0443 \u043f\u043e\u0432\u043d\u043e\u043c\u0430\u0441\u0448\u0442\u0430\u0431\u043d\u043e\u0457 \u0432\u0456\u0439\u043d\u0438 \u043f\u0440\u0438 \u0433\u0443\u0440\u0442\u043e\u0436\u0438\u0442\u043a\u0443 \u0430\u043a\u0430\u0434\u0435\u043c\u0456\u0457 \u0431\u0443\u043b\u043e \u0441\u0442\u0432\u043e\u0440\u0435\u043d\u043e \u0426\u0435\u043d\u0442\u0440 \u0432\u0456\u0434\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044f \u0434\u043b\u044f \u0434\u0456\u0442\u0435\u0439 \u0432\u0456\u043a\u043e\u043c 2\u201315 \u0440\u043e\u043a\u0456\u0432. \u0414\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c \u0441\u043f\u0440\u044f\u043c\u043e\u0432\u0430\u043d\u0430 \u043d\u0430 \u043f\u0441\u0438\u0445\u043e\u0435\u043c\u043e\u0446\u0456\u0439\u043d\u0443 \u043f\u0456\u0434\u0442\u0440\u0438\u043c\u043a\u0443 \u0442\u0430 \u043f\u043e\u0441\u0442\u0443\u043f\u043e\u0432\u0443 \u0441\u043e\u0446\u0456\u0430\u043b\u0456\u0437\u0430\u0446\u0456\u044e \u0434\u0456\u0442\u0435\u0439 \u0432 \u0443\u043c\u043e\u0432\u0430\u0445 \u0441\u0442\u0440\u0435\u0441\u0443.",
      challengesTitle:
        "\uD83D\uDCAA \u0412\u0438\u043a\u043b\u0438\u043a\u0438 \u0446\u0435\u043d\u0442\u0440\u0443",
      challenges: [
        "\u041e\u0431\u043b\u0430\u0448\u0442\u0443\u0432\u0430\u043d\u043d\u044f \u0431\u0435\u0437\u043f\u0435\u0447\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0441\u0442\u043e\u0440\u0443",
        "\u041d\u0430\u043f\u043e\u0432\u043d\u044e\u0432\u0430\u043d\u0456\u0441\u0442\u044c \u0433\u0440\u0443\u043f",
        "\u0421\u043f\u0440\u044f\u043c\u0443\u0432\u0430\u043d\u043d\u044f \u0437\u0430\u043d\u044f\u0442\u044c",
        "\u0420\u043e\u0431\u043e\u0442\u0430 \u0437\u0456 \u0437\u043c\u0456\u043d\u043d\u0438\u043c \u043a\u043e\u043b\u0435\u043a\u0442\u0438\u0432\u043e\u043c",
        "\u0421\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u043e\u0457 \u043a\u043e\u043c\u0430\u043d\u0434\u0438",
        "\u0410\u0434\u043c\u0456\u043d\u0456\u0441\u0442\u0440\u0443\u0432\u0430\u043d\u043d\u044f \u043f\u0440\u043e\u0454\u043a\u0442\u0443",
        "\u0417\u0430\u0431\u0435\u0437\u043f\u0435\u0447\u0435\u043d\u043d\u044f \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043c\u0438",
        "\u0406\u043d\u0434\u0438\u043a\u0430\u0442\u043e\u0440\u0438 \u044f\u043a\u043e\u0441\u0442\u0456",
      ],
      teamTitle:
        "\uD83E\uDD17 \u041f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430",
      team: [
        "\u041a\u043e\u043e\u0440\u0434\u0438\u043d\u0430\u0442\u043e\u0440",
        "\u041c\u0435\u043d\u0435\u0434\u0436\u0435\u0440",
        "2 \u0430\u0434\u043c\u0456\u043d\u0456\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0438",
        "14 \u0432\u043e\u0436\u0430\u0442\u0438\u0445",
        "\u0417\u0430\u043f\u0440\u043e\u0448\u0435\u043d\u0456 \u0444\u0430\u0445\u0456\u0432\u0446\u0456",
      ],
      center2Title:
        "\u0426\u0435\u043d\u0442\u0440 \u00abMr. Leader\u00bb (\u0432\u0456\u0434\u043a\u0440\u0438\u0442\u043e 3 \u0436\u043e\u0432\u0442\u043d\u044f 2024 \u0440.)",
      prereqTitle:
        "\uD83D\uDCA1 \u041f\u0435\u0440\u0435\u0434\u0443\u043c\u043e\u0432\u0438",
      prereqs: [
        "\u0420\u0456\u0437\u043d\u0438\u0439 \u0436\u0438\u0442\u0442\u0454\u0432\u0438\u0439 \u0434\u043e\u0441\u0432\u0456\u0434 \u0434\u0456\u0442\u0435\u0439",
        "\u041f\u0456\u0434\u0432\u0438\u0449\u0435\u043d\u0438\u0439 \u0437\u0430\u043f\u0438\u0442 \u043d\u0430 \u043f\u0441\u0438\u0445\u043e\u043b\u043e\u0433\u0456\u0447\u043d\u0443 \u0431\u0435\u0437\u043f\u0435\u043a\u0443",
        "\u0421\u043e\u0446\u0456\u0430\u043b\u044c\u043d\u0430 \u0432\u0456\u0434\u043f\u043e\u0432\u0456\u0434\u0430\u043b\u044c\u043d\u0456\u0441\u0442\u044c \u0437\u0430\u043a\u043b\u0430\u0434\u0443",
      ],
      uniqueTitle:
        "\u2B50 \u0423\u043d\u0456\u043a\u0430\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
      unique: [
        "\u041e\u0440\u0456\u0454\u043d\u0442\u0430\u0446\u0456\u044f \u043d\u0430 \u043b\u0456\u0434\u0435\u0440\u0441\u0442\u0432\u043e \u0437 \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u043e\u0433\u043e \u0432\u0456\u043a\u0443",
        "\u041f\u043e\u0454\u0434\u043d\u0430\u043d\u043d\u044f \u043e\u0441\u0432\u0456\u0442\u0438 \u0442\u0430 \u043f\u0456\u043a\u043b\u0443\u0432\u0430\u043d\u043d\u044f",
        "\u041f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u043e \u044f\u043a \u0446\u0456\u043d\u043d\u0456\u0441\u0442\u044c, \u0430 \u043d\u0435 \u0444\u043e\u0440\u043c\u0430\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        "\u0406\u043d\u0434\u0438\u0432\u0456\u0434\u0443\u0430\u043b\u044c\u043d\u0438\u0439 \u0441\u0443\u043f\u0440\u043e\u0432\u0456\u0434 \u043a\u043e\u0436\u043d\u043e\u0457 \u0434\u0438\u0442\u0438\u043d\u0438",
      ],
      resultsTitle:
        "\uD83D\uDCCC \u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0438\u0432\u043d\u0456\u0441\u0442\u044c \u043c\u043e\u0434\u0435\u043b\u0456",
      results: [
        "\u0423\u0441\u043f\u0456\u0448\u043d\u0430 \u0430\u0434\u0430\u043f\u0442\u0430\u0446\u0456\u044f \u0434\u0456\u0442\u0435\u0439 \u0412\u041f\u041e",
        "\u0417\u043d\u0438\u0436\u0435\u043d\u043d\u044f \u0440\u0456\u0432\u043d\u044f \u0442\u0440\u0438\u0432\u043e\u0436\u043d\u043e\u0441\u0442\u0456",
        "\u0424\u043e\u0440\u043c\u0443\u0432\u0430\u043d\u043d\u044f \u0434\u043e\u0432\u0456\u0440\u0438 \u043c\u0456\u0436 \u0434\u0438\u0442\u0438\u043d\u043e\u044e \u0442\u0430 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u043e\u043c",
        "\u0410\u043a\u0442\u0438\u0432\u043d\u0435 \u0437\u0430\u043b\u0443\u0447\u0435\u043d\u043d\u044f \u0431\u0430\u0442\u044c\u043a\u0456\u0432",
        "\u0411\u0435\u0437\u043f\u0435\u0447\u043d\u0435, \u0456\u043d\u043a\u043b\u044e\u0437\u0438\u0432\u043d\u0435 \u0441\u0435\u0440\u0435\u0434\u043e\u0432\u0438\u0449\u0435",
        "\u041f\u0456\u0434\u0432\u0438\u0449\u0435\u043d\u043d\u044f \u044f\u043a\u043e\u0441\u0442\u0456 \u043e\u0441\u0432\u0456\u0442\u043d\u0456\u0445 \u043f\u043e\u0441\u043b\u0443\u0433",
      ],
      intlTitle:
        "\uD83C\uDF0D \u041c\u0456\u0436\u043d\u0430\u0440\u043e\u0434\u043d\u0430 \u0441\u043f\u0456\u0432\u043f\u0440\u0430\u0446\u044f \u2014 \u0416\u043e\u0432\u0442\u0435\u043d\u044c 2025",
      intlp:
        "27 \u0436\u043e\u0432\u0442\u043d\u044f 2025 \u0440\u043e\u043a\u0443 \u0432\u0456\u0434\u0431\u0443\u043b\u0430\u0441\u044f \u043d\u0430\u0434\u0437\u0432\u0438\u0447\u0430\u0439\u043d\u043e \u043f\u043b\u0456\u0434\u043d\u0430 \u043e\u043d\u043b\u0430\u0439\u043d-\u0437\u0443\u0441\u0442\u0440\u0456\u0447 \u0456\u0437 Parent Cooperative Preschools International (PCPI, \u0421\u0428\u0410). \u0422\u0435\u043c\u043e\u044e \u0441\u0442\u0430\u043b\u043e \u0441\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u0438\u0445 \u0434\u0438\u0442\u044f\u0447\u0438\u0445 \u0441\u0430\u0434\u043a\u0456\u0432 \u0432 \u0423\u043a\u0440\u0430\u0457\u043d\u0456.",
      delegatesTitle:
        "\u0410\u043c\u0435\u0440\u0438\u043a\u0430\u043d\u0441\u044c\u043a\u0430 \u0441\u0442\u043e\u0440\u043e\u043d\u0430:",
      delegates: [
        "\u0414\u0456\u0430\u043d\u043d\u0430 \u0420\u043e\u0443\u0437 \u2014 \u043f\u0440\u0435\u0437\u0438\u0434\u0435\u043d\u0442 PCPI, \u0432\u0438\u043a\u043b\u0430\u0434\u0430\u0447 Hunters Woods Cooperative Preschool (\u0412\u0456\u0440\u0434\u0436\u0438\u043d\u0456\u044f, \u0421\u0428\u0410)",
        "\u041d\u0435\u043d\u0441\u0456 \u0420\u0435\u043d\u043d\u0435\u0440 \u2014 \u0432\u0456\u0446\u0435\u043f\u0440\u0435\u0437\u0438\u0434\u0435\u043d\u0442\u043a\u0430 PCPI, \u043a\u0435\u0440\u0456\u0432\u043d\u0438\u043a \u0441\u0430\u0434\u043e\u0447\u043a\u0430 \u0437 20+ \u0440\u043e\u043a\u0430\u043c\u0438 \u0434\u043e\u0441\u0432\u0456\u0434\u0443",
      ],
      q1: "\uD83D\uDCAC \u041e\u0441\u043d\u043e\u0432\u043e\u044e \u0443\u0441\u043f\u0456\u0445\u0443 \u0454 \u0434\u043e\u0432\u0456\u0440\u0430, \u0432\u0437\u0430\u0454\u043c\u043e\u043f\u043e\u0432\u0430\u0433\u0430 \u0442\u0430 \u0433\u043e\u0442\u043e\u0432\u043d\u0456\u0441\u0442\u044c \u0434\u0456\u044f\u0442\u0438 \u0441\u043f\u0456\u043b\u044c\u043d\u043e.",
      q2: "\uD83D\uDCA1 \u0413\u043d\u0443\u0447\u043a\u0456\u0441\u0442\u044c, \u0441\u0430\u043c\u043e\u0444\u0456\u043d\u0430\u043d\u0441\u0443\u0432\u0430\u043d\u043d\u044f \u0442\u0430 \u0441\u0438\u043b\u0430 \u0433\u0440\u043e\u043c\u0430\u0434\u0438 \u0440\u043e\u0431\u043b\u044f\u0442\u044c \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u0438 \u0441\u0442\u0456\u0439\u043a\u0438\u043c\u0438.",
      q3: "\uD83C\uDF89 \u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0438\u0445 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0456\u0432 \u0437\u0430\u043f\u0440\u043e\u0441\u0438\u043b\u0438 \u043d\u0430 \u043a\u043e\u043d\u0444\u0435\u0440\u0435\u043d\u0446\u0456\u044e PCPI \u2014 6\u20137 \u0431\u0435\u0440\u0435\u0437\u043d\u044f 2026 \u0440. \u0432 \u041a\u0430\u043b\u0456\u0444\u043e\u0440\u043d\u0456\u0457.",
    },
    mission: {
      pageTitle:
        "\u041c\u0456\u0441\u0456\u044f \u0442\u0430 \u0446\u0456\u043d\u043d\u043e\u0441\u0442\u0456",
      goalTitle: "\u041c\u0435\u0442\u0430",
      goalText:
        "\u0421\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u0443\u043c\u043e\u0432 \u0434\u043b\u044f \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u043e\u0433\u043e \u0440\u043e\u0437\u0432\u0438\u0442\u043a\u0443 \u0434\u0456\u0442\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 \u043a\u043e\u043e\u043f\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u0443 \u043e\u0441\u0432\u0456\u0442\u043d\u044e \u0434\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c, \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u0435 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u043e \u0442\u0430 \u0440\u0435\u0430\u043b\u0456\u0437\u0430\u0446\u0456\u044e \u043f\u0440\u0430\u0432 \u0431\u0430\u0442\u044c\u043a\u0456\u0432.",
      activitiesTitle:
        "\u041f\u0440\u0435\u0434\u043c\u0435\u0442 \u0434\u0456\u044f\u043b\u044c\u043d\u043e\u0441\u0442\u0456",
      activities: [
        "\u041e\u0440\u0433\u0430\u043d\u0456\u0437\u0430\u0446\u0456\u044f \u043e\u0441\u0432\u0456\u0442\u043d\u044c\u043e\u0457 \u0434\u0456\u044f\u043b\u044c\u043d\u043e\u0441\u0442\u0456 \u0434\u043e\u0448\u043a\u0456\u043b\u044c\u043d\u044f\u0442",
        "\u041f\u0456\u0434\u0442\u0440\u0438\u043c\u043a\u0430 \u0433\u0440\u0443\u043f \u043a\u043e\u0440\u043e\u0442\u043a\u043e\u0442\u0440\u0438\u0432\u0430\u043b\u043e\u0433\u043e \u043f\u0435\u0440\u0435\u0431\u0443\u0432\u0430\u043d\u043d\u044f",
        "\u0420\u043e\u0437\u0440\u043e\u0431\u043a\u0430 \u0456\u043d\u0434\u0438\u0432\u0456\u0434\u0443\u0430\u043b\u044c\u043d\u0438\u0445 \u043e\u0441\u0432\u0456\u0442\u043d\u0456\u0445 \u0442\u0440\u0430\u0454\u043a\u0442\u043e\u0440\u0456\u0439",
        "\u0406\u043d\u043a\u043b\u044e\u0437\u0438\u0432\u043d\u0435 \u043d\u0430\u0432\u0447\u0430\u043d\u043d\u044f",
        "\u0422\u0440\u0435\u043d\u0456\u043d\u0433\u0438, \u0441\u0435\u043c\u0456\u043d\u0430\u0440\u0438 \u0434\u043b\u044f \u0431\u0430\u0442\u044c\u043a\u0456\u0432 \u0456 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0432",
        "\u0417\u0430\u043b\u0443\u0447\u0435\u043d\u043d\u044f \u0432\u043e\u043b\u043e\u043d\u0442\u0435\u0440\u0456\u0432 \u0442\u0430 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u043e",
        "\u0413\u0440\u0430\u043d\u0442\u043e\u0432\u0430 \u0442\u0430 \u0433\u043e\u0441\u043f\u043e\u0434\u0430\u0440\u0441\u044c\u043a\u0430 \u0434\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        "\u0420\u043e\u0437\u0432\u0438\u0442\u043e\u043a \u0431\u0430\u0442\u044c\u043a\u0456\u0432\u0441\u044c\u043a\u043e\u0433\u043e \u0441\u0430\u043c\u043e\u0432\u0440\u044f\u0434\u0443\u0432\u0430\u043d\u043d\u044f",
      ],
      principlesTitle:
        "\u041f\u0440\u0438\u043d\u0446\u0438\u043f\u0438 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u043e\u0433\u043e \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u0430",
      principles: [
        {
          icon: "\uD83E\uDD1D",
          title:
            "\u0412\u0437\u0430\u0454\u043c\u043d\u0430 \u043f\u043e\u0432\u0430\u0433\u0430",
        },
        { icon: "\uD83E\uDEB6", title: "\u0414\u043e\u0432\u0456\u0440\u0430" },
        {
          icon: "\u2696\uFE0F",
          title:
            "\u0420\u0456\u0432\u043d\u0456\u0441\u0442\u044c \u0441\u0442\u043e\u0440\u043e\u043d",
        },
        {
          icon: "\uD83D\uDE4C",
          title:
            "\u0414\u043e\u0431\u0440\u043e\u0432\u0456\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83D\uDCA1",
          title:
            "\u0412\u0456\u0434\u043f\u043e\u0432\u0456\u0434\u0430\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83C\uDF10",
          title:
            "\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u0456\u0441\u0442\u044c \u0456 \u043f\u0440\u043e\u0437\u043e\u0440\u0456\u0441\u0442\u044c",
        },
        {
          icon: "\uD83D\uDC76",
          title:
            "\u0406\u043d\u0442\u0435\u0440\u0435\u0441\u0438 \u0434\u0438\u0442\u0438\u043d\u0438",
        },
      ],
    },
    join: {
      pageTitle:
        "\u041f\u0440\u0438\u0454\u0434\u043d\u0443\u0439\u0442\u0435\u0441\u044f \u0434\u043e \u043d\u0430\u0441!",
      cardTitle: "\u0414\u043e\u043b\u0443\u0447\u0438\u0442\u0438\u0441\u044c",
      cardText:
        "\u041c\u0438 \u0440\u0430\u0434\u0456 \u0431\u0430\u0442\u044c\u043a\u0430\u043c, \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0430\u043c, \u0432\u043e\u043b\u043e\u043d\u0442\u0435\u0440\u0430\u043c \u0442\u0430 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430\u043c, \u044f\u043a\u0456 \u0440\u043e\u0437\u0434\u0456\u043b\u044f\u044e\u0442\u044c \u043d\u0430\u0448\u0456 \u0446\u0456\u043d\u043d\u043e\u0441\u0442\u0456.",
      roles: [
        {
          icon: "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67",
          role: "\u0411\u0430\u0442\u044c\u043a\u0438",
          desc: "\u0423\u0447\u0430\u0441\u0442\u044c \u0432 \u0443\u043f\u0440\u0430\u0432\u043b\u0456\u043d\u043d\u0456 \u043e\u0441\u0432\u0456\u0442\u043d\u0456\u043c \u043f\u0440\u043e\u0446\u0435\u0441\u043e\u043c",
        },
        {
          icon: "\uD83D\uDC69\u200D\uD83C\uDFEB",
          role: "\u041f\u0435\u0434\u0430\u0433\u043e\u0433\u0438",
          desc: "\u041f\u0440\u0438\u0454\u0434\u043d\u0430\u0439\u0442\u0435\u0441\u044f \u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u043a\u043e\u043c\u0430\u043d\u0434\u0438",
        },
        {
          icon: "\uD83D\uDE4B",
          role: "\u0412\u043e\u043b\u043e\u043d\u0442\u0435\u0440\u0438",
          desc: "\u0414\u043e\u043f\u043e\u043c\u043e\u0433\u0430 \u0432 \u043e\u0440\u0433\u0430\u043d\u0456\u0437\u0430\u0446\u0456\u0457 \u0437\u0430\u0445\u043e\u0434\u0456\u0432",
        },
        {
          icon: "\uD83C\uDFE2",
          role: "\u041f\u0430\u0440\u0442\u043d\u0435\u0440\u0438",
          desc: "\u0421\u043f\u0456\u0432\u043f\u0440\u0430\u0446\u044f \u0443 \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u0430\u0445 \u0442\u0430 \u0433\u0440\u0430\u043d\u0442\u0430\u0445",
        },
      ],
    },
    footer: {
      name: "\u0426\u0435\u043d\u0442\u0440 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u0430",
      org: "\u041a\u0440\u0435\u043c\u0435\u043d\u0447\u0443\u0446\u044c\u043a\u0430 \u0433\u0443\u043c\u0430\u043d\u0456\u0442\u0430\u0440\u043d\u043e-\u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0456\u0447\u043d\u0430 \u0430\u043a\u0430\u0434\u0435\u043c\u0456\u044f",
      links:
        "\u0428\u0432\u0438\u0434\u043a\u0456 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f",
      intlTitle:
        "\u041c\u0456\u0436\u043d\u0430\u0440\u043e\u0434\u043d\u0430 \u0434\u0456\u044f\u043b\u044c\u043d\u0456\u0441\u0442\u044c",
      intlText:
        "\u041f\u0430\u0440\u0442\u043d\u0435\u0440 Parent Cooperative Preschools International (PCPI, \u0421\u0428\u0410)",
      copy: "\u00A9 2025 \u0426\u0435\u043d\u0442\u0440 \u043f\u0435\u0434\u0430\u0433\u043e\u0433\u0456\u0447\u043d\u043e\u0433\u043e (\u0431\u0430\u0442\u044c\u043a\u0456\u0432\u0441\u044c\u043a\u043e\u0433\u043e) \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0441\u0442\u0432\u0430",
    },
    comingSoon:
      "\u041a\u043e\u043d\u0442\u0435\u043d\u0442 \u043d\u0435\u0437\u0430\u0431\u0430\u0440\u043e\u043c \u0437'\u044f\u0432\u0438\u0442\u044c\u0441\u044f.",
    backHome: "\u041d\u0430 \u0433\u043e\u043b\u043e\u0432\u043d\u0443",
  },
};

// Real photos from picsum.photos — loads fine in browser
const IMGS = {
  hero: "https://picsum.photos/id/1062/1400/600",
  children1: "https://picsum.photos/id/1041/800/450",
  children2: "https://picsum.photos/id/395/800/450",
  classroom: "https://picsum.photos/id/20/800/450",
  teamwork: "https://picsum.photos/id/1067/800/450",
  partnership: "https://picsum.photos/id/1043/800/450",
  kids_play: "https://picsum.photos/id/213/800/450",
  building: "https://picsum.photos/id/1029/800/450",
};

function LangToggle({ lang, setLang }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        background: "rgba(255,255,255,0.1)",
        borderRadius: 20,
        padding: "3px 4px",
      }}
    >
      {["en", "ua"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          style={{
            background: lang === l ? "#fff" : "transparent",
            color: lang === l ? "#1a5276" : "#fff",
            border: "none",
            borderRadius: 16,
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s",
            letterSpacing: 0.5,
          }}
        >
          {l === "en" ? "🇬🇧 EN" : "🇺🇦 UA"}
        </button>
      ))}
    </div>
  );
}

function Navbar({ current, onNavigate, lang, setLang, t }) {
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    { id: "home" },
    { id: "center", children: ["history", "structure", "team", "partners"] },
    { id: "mission" },
    { id: "activities", children: ["consultations", "family-events"] },
    {
      id: "resources",
      children: ["articles", "materials", "webinars", "tips"],
    },
    { id: "news" },
    { id: "events" },
    { id: "join" },
  ];
  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #0a2e52 0%, #1a5276 100%)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            flexShrink: 0,
          }}
          onClick={() => onNavigate("home")}
        >
          <img
            src="data:image/png;base64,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"
            alt="logo"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
              background: "#fff",
              padding: 2,
            }}
          />
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: 13,
                lineHeight: 1.2,
              }}
            >
              Center for Partnership
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
              Kremenchuk Academy
            </div>
          </div>
        </div>
        <div
          style={{ display: "flex", gap: 1, alignItems: "center" }}
          className="desktop-nav"
        >
          {navItems.map((item) => (
            <div
              key={item.id}
              style={{ position: "relative" }}
              onMouseEnter={() => item.children && setOpen(item.id)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                onClick={() => !item.children && onNavigate(item.id)}
                style={{
                  background:
                    current === item.id
                      ? "rgba(255,255,255,0.2)"
                      : "transparent",
                  border: "none",
                  color: "#fff",
                  padding: "7px 9px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: current === item.id ? 600 : 400,
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  whiteSpace: "nowrap",
                }}
              >
                {t.nav[item.id]}
                {item.children && (
                  <span style={{ fontSize: 9, color: "#fff", opacity: 0.8 }}>
                    ▾
                  </span>
                )}
              </button>
              {item.children && open === item.id && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    background: "#fff",
                    borderRadius: 8,
                    padding: "6px 0",
                    minWidth: 200,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                    border: "1px solid rgba(0,0,0,0.08)",
                    zIndex: 200,
                  }}
                >
                  {item.children.map((cid) => (
                    <button
                      key={cid}
                      onClick={() => {
                        onNavigate(cid);
                        setOpen(null);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        padding: "9px 14px",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        fontSize: 13,
                        color: "#1a3a5c",
                      }}
                      onMouseEnter={(e) =>
                        (e.target.style.background = "#f0f6ff")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.background = "transparent")
                      }
                    >
                      {t.nav[cid]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <LangToggle lang={lang} setLang={setLang} />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-menu-btn"
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            ☰
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div
          style={{
            background: "#0a2e52",
            padding: "12px 20px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {navItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  padding: "9px 0",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {t.nav[item.id]}
              </button>
              {item.children &&
                item.children.map((cid) => (
                  <button
                    key={cid}
                    onClick={() => {
                      onNavigate(cid);
                      setMobileOpen(false);
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      color: "rgba(255,255,255,0.8)",
                      padding: "7px 0 7px 14px",
                      cursor: "pointer",
                      fontSize: 13,
                    }}
                  >
                    {t.nav[cid]}
                  </button>
                ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

function PageWrapper({ title, subtitle, children }) {
  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg, #0a2e52 0%, #1a5276 100%)",
          padding: "44px 24px 36px",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          {subtitle && (
            <div
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 12,
                marginBottom: 6,
                textTransform: "uppercase",
                letterSpacing: 1.5,
              }}
            >
              {subtitle}
            </div>
          )}
          <h1
            style={{
              margin: 0,
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
        </div>
      </div>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "36px 24px" }}>
        {children}
      </div>
    </div>
  );
}

function Card({ children, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #e8f0fe",
        padding: 24,
        marginBottom: 24,
        borderLeft: accent ? `4px solid ${accent}` : undefined,
        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      }}
    >
      {children}
    </div>
  );
}

function BulletList({ items, icon = "•" }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "10px 0" }}>
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            display: "flex",
            gap: 10,
            padding: "6px 0",
            fontSize: 15,
            color: "#2c3e50",
            borderBottom: "1px solid #f5f5f5",
          }}
        >
          <span style={{ color: "#1a5276", fontWeight: 700, flexShrink: 0 }}>
            {icon}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }) {
  return (
    <h2
      style={{
        color: "#1a5276",
        fontSize: 21,
        fontWeight: 700,
        marginTop: 32,
        marginBottom: 12,
        paddingBottom: 8,
        borderBottom: "2px solid #e8f0fe",
      }}
    >
      {children}
    </h2>
  );
}

function Img({ src, alt, style = {} }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      style={{
        width: "100%",
        objectFit: "cover",
        borderRadius: 12,
        display: "block",
        ...style,
      }}
      onError={(e) => {
        e.target.parentNode && (e.target.parentNode.innerHTML = "");
      }}
    />
  );
}

function EmptyPage({ title, onNavigate, t }) {
  return (
    <PageWrapper title={title}>
      <div style={{ textAlign: "center", padding: "60px 0", color: "#7f8c8d" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🚧</div>
        <p style={{ fontSize: 16 }}>{t.comingSoon}</p>
        <button
          onClick={() => onNavigate("home")}
          style={{
            marginTop: 16,
            padding: "10px 24px",
            background: "#1a5276",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          {t.backHome}
        </button>
      </div>
    </PageWrapper>
  );
}

function HomePage({ onNavigate, t }) {
  const h = t.home;
  return (
    <div>
      {/* Hero — pure CSS gradient, no image */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #0a2e52 0%, #1a5276 55%, #1a8a6e 100%)",
          padding: "60px 20px",
          overflowX: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 32,
            flexWrap: "wrap",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <div style={{ flex: 1, minWidth: 0, maxWidth: "100%" }}>
            <div
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: 11,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              {h.tagline}
            </div>
            <h1
              style={{
                color: "#fff",
                fontSize: "clamp(24px, 5vw, 48px)",
                fontWeight: 800,
                margin: "0 0 20px",
                lineHeight: 1.15,
                wordBreak: "break-word",
                overflowWrap: "break-word",
              }}
            >
              {h.title}
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.82)",
                fontSize: "clamp(14px, 2vw, 17px)",
                lineHeight: 1.7,
                margin: "0 0 32px",
              }}
            >
              {h.subtitle}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={() => onNavigate("history")}
                style={{
                  padding: "13px 28px",
                  background: "#f39c12",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                {h.btnHistory}
              </button>
              <button
                onClick={() => onNavigate("join")}
                style={{
                  padding: "13px 28px",
                  background: "transparent",
                  color: "#fff",
                  border: "2px solid rgba(255,255,255,0.45)",
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                {h.btnJoin}
              </button>
            </div>
          </div>
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAYAAAB5fY51AADEO0lEQVR42ux9d5hcR5X9uVXvdZyck6RRzpJlyXKS7ZEzxsYYowETDJgclrAs7MIPmBlYdmHZZZewJniNwWCDZwzYOMcZJ9nKOWtyzqHze6/q/v54PdJYyNiAbU3o+33ztTTd092vXtWpc0/dAKQsZSlLWcpSlrKUpSxlKUtZylKWspSlLGUpS9k0N2YWzPUGM0tmFqkRSVnKUjZJwapW/tnvav/8dylL2ethlBqClP09zIqINHNoJRB6O6D3AHlHiHxHmJmIiFOjlLLX04zUEKTsbwQrIiLtJJpujrU+e3ukr9FIWDEECxbZHD36DQD/Mf6a1GilLMWwUjYJmNXQBt2767nDD/+Cg/FOByIhwmapnLfhZvgXXbeYiI6OvzY1ail7PSwlkKbsb7AGd97YoxfZ3QfYG+50sjzKzDHiMj3R50Q7j2hEms9LbYopSwFWyiaPaRHV8Ri8IkIJAEp74dEJEEaFRuj8JLilACtlKcBK2eSYP0REwMu1dSICTv1lylKWAqyUnWkjIUDjXh8ziGgcsFKWshRgpWwyWIX7YJgQUgJgMOMEWEkpkJKuUpYCrJRNLpMCJAwwJIgIPO4HCgNCpCJmUpYCrJRNLmMYPoA8kGSABUMRQZEJLb2p0UlZCrBSNqkolmEYJjgpr49rWVJKCJFyCVP2+luKt6fs7zAaUixAcM8Kx8V2KSVgiNQpYcpSgJWySWHJyPW0l8KRGEga8gTLoiRggTypYUpZyiVM2SQyr4AwwSRAwgUrJkkOGwCMl9zXVKSYVspSgJWySWKmD0pKQDBIABoCjvABCHakBidlKZcwZZNrxzMMMBhMAECAIEhDAjBScytlKYaVssllRARNrqilwGx4PXIsFBoDgtuTL0lVakhZCrBSNlkYloAQAhAEJgKEABNrALHU6KQsBVgpm1wMS3oBISEIkMSuV2h4UnMrZW+IpXSGlP19eGX4ARIQYBhgN3g0JV+lLMWwUjYJLaGJLSElNAgaBJAESTM1MilLAVbKJo2Nx1YNEfSwND3QEMyQYCEhjRRgpSwFWCmbRK5g8rHU6w8U2koBJIhJgCHGNayUpSwFWCmbBGh1sqnE4YTlNPoDGQBrDWgIQZCprJyUpQArZZMQuBJseOLjjIoIIAgQpUT3lKUAK2WT0DMUUgghJCAMQEhoCAjTlEiVHE1ZCrBSNhlBywUqgiYBYZiAoFEADqdAK2UpwErZ5DGGkAQSAhrkRmFJA4BMzauUpQBr0i/fqipRW1srubZWMvPMYBfkBQsPpHYgYEOzhmGYQQCSZkirL+YqwVwrmXnm3PczZCl19HWbtEyntmRP/m5aL1oSHghhggVDkAIEgQwxYzSsmXrfU4A19SctM3MJgGLABmDuJiI13ScvCUBIAw5JMCR7/QFirZsBxKY722BmQUSamUuB8CIARUDaw0Q0mgKtFGBN1kkrAWh2Oj5ldT39b037t2Rm5RSiaNG6rcyRGwD0sNtgdFpOXgEhSEhoJmiAvT4/pOBGIooz10qiSjVd7zsRKXbaP2v1v/iv7bufS88uyEPm3LP3MvOlAIan831PAdYUdgeY2R/tOlrTtfnuTDF0SHUfMdhP8fWZSwO/peDCS5irBAg8LRUdQXEhjWSZZAkmARamZ5rfdwFUM3N8UXzgxe+01v/a7xs4rjoPa+U1aVVwWX4lUdlPmOsNAE5qpbyeG2TK/u75C0AMjwzDHuvjTFOJggBkx46HlT3ceAEzryCq0XxPrZxmi9bd7AzzeV9mBgQpDaGgSACY9qyCiWo0ok2/iB1/0a8Hm5yAT8pCg8RoV7u2QmPzUssiBViTlmUBULkFcy1fViE5DrOXbfI5QxzrazSArg8CIGzKn556jjAdSANg5eKUMEAkp/P9Fkm9sjwx2rOi7/A2nW4qqbVGnA0KZheSJz2v3n11qgFHCrAmkRERo6FBElHMV1j8naz56xBxDBbaRtBg2XHwJY72HP84MxcAFYqrqqbheGsCjcdhSZA0IOS0Vhrcjcdp/Y7VdzQTkV4dgEVgRiiQjcwFqwjIH5rAvlOWAqxJZBUbFTMIKPpf/6zVrUbxUhmFR3uEIk+0S4nho2lAayURMaorpt94C+EClDCgya2HBTk9GVaSTWtmLrIGm97WfXAzZ3ggQSbGlNcpWnuVRFrRfdXAVvfAgVL17FOANdlYFhioFUSkffnlTxSvuhijOsAkJYKGJXsOv8RqdOArzFwGVGhXsJ1WU4iF6QETgSHcSHcypimzaJBExA46v6CG2/w81qU8BijKHlYZc2TugvMZsuh7NUQa2JRaHCnAmqy2SXN9vQEUfcpTuOKxjPlnUVgp5ZM22QNNSg4fKwa6P5jccacbYJmQAlrrJOEyAEy/U0KXXVUoZk7n/s539x98CekyIaRiTiCI3MXnjcFffhFRYHNS51KpdZECrEnKsohRARCRLTPKHio761IRowzNwkSaqUTr/mfZHum8iZkDANT0CqgUXUAyn5ABaXpAhuycruwKGNqgRxpnR/uOKo+ASMDU3sJFyJ53dowo4wXmKoGUdpUCrMkPWhsdrq2VQMHPKWPersyFF5tjtkd5DYh4/3FtRpuWAZ3/5E76hukg8iQXJb3EDEBKAkkWhgfCxIvuc9PjZDTJrjQzm053c3XfsWeQbkTBJDFMWShafSkZ2bO/UltbK4HlqQj3N9BSgaOvq2e4iYkowczv8c9ev3Wg/XCaT3dyupGg7t1Pc0Fg9seZ+XsAxadP6oYw3YBR6U4nIQFMt6LudYKoUjGHrxSRY+vjXQd1rmnIsQSp7MXrpMiafT9R3i/HU3VSCyHFsKaKa6iZ6w0iOpxRNP9n+fPPQlxB+UiIeF8zJwbbioH4BUlyMk3GnjULA5AGNDjZMcecZgzjADOz4YQOf6/3eL1OJ80EAwkR4MIV50FklP4h6ean1lMKsKaaVTBzlYBv7kMFS86juEiHkgYM4SDctoOc0SP/SkQ8DUTZJJPI3RmKqmGfJGnAYjekYfrozW7OYI0Geq81ho6uCHUeZeEzZcSKq7LlFQYC838INP02qXGl0nBSLuGUY1kqGbqwBWmlzxYv23hxaP+DKuARItzfwqG+pgXMXAigL/n6qc5GYgyphJRgZpAwAIxLdBXTwR0EQNCj/R8ZadyDIFnQChwP5pNRtjIM/7zvEpE9/cJVUgxrpgFXDEbpB7yl64cQLCJJYCM+oMVoax5ih291gapuOoy/ENJwW3wJCRJy2kwrtxLHJs08fLUOd7x1sHWf9ptSxi1S+asuE97SRb8hoq6kDJDSrlKANWXBSjNXGUT+Fl9m6dczF28Qw7bkdC/ESMtWHR9svIKZZ7mLYRqk6xgGjXd9ZjGdotzrXAYca/t0qH0Hp4motlmyypovvYWrByHmVrt16ytSMVcpwJrqVu1GtQdKHvfPWZtwAkWCmWEkhjRC7emO1fw5l2VN+XQdBklbSA80aDxwdDqwK+FuKLw01N95yWDLXphSy6iWOn/pBvLlzHmOiHpRVZUKY0gB1vRgWe6D/7iRWf7FspWXYsTxKK/XkL2Hn9cIt3+amecSbXSmov7hViyolQAipJytgbQMMEhBGNNkXjUIImIdPvwVOXIk3ZsYVIqYvQXl5CtafgRy7nu5tlaiujoFVinAmjam3ePuoru9+YsTZs5cqZkg4iMc7Tnmg2p/a9L1mLIBlkTEJAwHZECTYYTDEQCBrePXPzXZVZVIpuEUJEY63tpzfCv7fZAR5dWFSy4RntwFvyCiKPLzU+wqBVjTimWxG3RIwyJr1n8VLr+coo6hfR6IwcatbA21fN9Nip7iWpaQBCEBKclWDMAcmtp3LhmtHmv8VwodyzHiPVoB7Cs9y9Dpi/YBBT9gZoGKjSntKgVY0w21KjVzrSQ562s6rfzRtJIlwnFiWoy1KBlpNoGey6e6liWSYjuThDS9wBQOl3HLWVdqZi5X8Y5N/Y2bdZphUExncvrc82Nm/sqPEVHC3Y9SOYMpwJpueAXweE6dmVt+T96S9RTXxEFp0XD7YY6P9lYysw/on7KTnzxmssqoBEnJU9UVdK1CEIiBzk9GR49l6XCPhgOdPXu18OXMf5oo+FIyjCHFrlKANV2tQrkuX+6flL+8LVCyQrIhaLTnuPLGO94C9P7TePrH1GRYBgQAzQTDDNJUZVju4UeFYg6drWKdX2rd+4L2G2REJFGg/Cwys+Z/39Uk+1PMKgVY05hlETFQTUQ0JIMlPyhcdhlFKMjpGIXdugXOSPciN/1jiroYQkITweP1CUc5nQC6XXI51a7HPRkERmehax9lhNtY2VCZCy6UInf+ZiCtwb2dlSl2lQKsaQ9aiuvrDTKKvu8E59yZNns9CU5wrHuPVqHOy5i5fEJaz9S6NmmAhISQJkiIKIDESaCeMuyKgAbNzHmxka6vhVq2chYicLwF8M++MCp9yz+RimafgYDFXCuZWc7I3KuKCmYGGYFFv8xbepkYEVkyygl2ho+U6NiBHyf7G0y5EAcpTUAYEKaHhJBRAPEpSBWTSc491/vRsy480KGi7Oei5RVSZpXfRUT7ks1TZyRonVi3Z7iRinjzLpjJrRdUqYhIuekrtXKG3XcNMI2OJnbDV/R89sLzyBIeDLbtYmu04zJmPRegqRfiQAZImCAhQYJ4asYmVWtm9ltjnR8c2vuMhlBkZ5aRLFzWK8x5301usDNOu3LXresGE5Gimpoz2pfgTfvgZEkVzWxdxMxXMcfK3aJoLKZFPt1rHAOgjrKysoZhlH4md/6FJChIwh5zdKjVB6v5i+5R+VQJcXBPP4UU9cLwwmGegvxwPMm5hoHwhWaiZ0O47zgrx+ZZay6VIqushogak/qWnmFgJdx1C2bm85h5IzMXJ3NlxbQErHFmxcxBHjtwR+LYQ8+OHL73UWf0wBbmoZuJSBPV6JniIrogXSuJvHvgLb47Z8FGQQwMtm5DbLj5HcycefJUcWqYUjrsalgGhJyK/SfqQAR2xo59ZKRjMxsYUsGS1YbjX7QVmH236wnMrATn8eqpzJzBqvlP8fbHXxw6WPu0Gtv9EnPvzWdqzb4JH1hNRMQqfvzOcMu2Dx599KdO25M/UUceubUg2vr8r5hbHmfunZ8cnBniIm7SzCykf+l7kb3sxUD2bBNjHZYn0VoMtH50qgWSStMrKdmbEONdn3kqLcxKxczLONRyY6hrP5MZMPyzzo8bOed8jIhGT7LjmeMGuusxUgLr6EPRI09f1/joj1TnM7eplmd+PTvW03gbMxcDxG92QxXxRl84qgFmTg/1NM3v3vu0k+0BFXqUDI4c4qOP/UwP7X7kCiCxm52em5KnZJ7pPiHcyf9zqZWDYFH5Cxlzz2WpPRhu3snxvsbPMXOay7KmiIMlvUyGB0JKCENOxQXq0fFdP4kN7DQ8MTjBkvNAmbN/Q+Td4waJzpwwBpc0VBNzuBiqa/vYngc3tDX8xsmXYVniTUir86CNkU4PMHxZMtJfThvAAgCqqXGrFminjK2wlGBBSiMgiHJlTHS/+Ee777nfpCHa+WVmXkxEFnOVmF6tsE5n2Uk9xPeQLF1Owl8i4iPdWsV6yoDYWhfUaqcMyyJpgMkDImMqLc7xWLHs8GDThaGOQyyQJTLmXyICuUvuYWZCw0xyA0HugViNhu74auRofXHnjoetAq8ypHLgcxyY2ibmhAasvGmqYVUJAKHMnLLOtLKlFEqEHGV64MAHQ2nkei1zZP/juqXh7rOibfU7mEc/RFSj3fIl09dFJHqX25+wy9oKM7sxc8UGw9FQGG6CPXjoPQCAhqnSJkuBIaHhATlTap8RRMSJxOGbafC4MMbGbN+sBQay5jwMOIcBECpmhnbl6lEsmEMFzJ1P9e566jMtz9+nsn3k0cqGJkKCPbB9mWQUlAggfXPyT/W0ASyXJSwnItLIKvynkvNvTMiFFeZQjG2PjrIXMTjM8PuloO7tuv3pnwfQv+sXbHf+b/Lv1fQV49m9xNLSKFD8Vn/R8m4jf44x0r7fQaTlFmZeSRs3OlMj9EOChBs86jahmCquDzRz5DwZ7fxOuH2ndtJyDLN0TRhi7s1EeR0AeAZpV0RECtbQF9H+7KVDO+5zcjyW9OowhMFwTIk28lmLLn+P9KTN+zpRcOuZiEt7411CV9AkoqInkFZ+7vxLP9C6+JqPmGNmAY1pj9bSA9I2skRY5Dpt2H/ff6uBA499irllN9stb3XFv/2eaTpDNDMbRL4j8OZ/q2h5hXCcuCPGDhs6su/DUwesTYI0oEmAxFSpNtpARMTa6X4/DR0UKjxg5yy+SHgLlv6ciAbd+zL9wco9xd9uuuSg792h5m1faH78DrvQDEmvjoCIEEEaD6hMe8X1n/LI2ec8Bu+c7yQ30jc9zEO8SQuTXTTO2QNv4UZj/vWfz77oo/0oWydiMVt5tESc0uFIg3I9I3Jw251qcNtvVoNDv2HmlUQrrGSk7XTUtZLHw1mbjayV8OYv93Z1HObIUMdnARQDm3jyA5ewGQSSBkBiSixSYKNi5qzoYNu7Bo7uZiNrjsfJXNYpPPOrkzLGzBDaq6uJaJ3NqvtnTseLv+3bepf0S8dgYRIgEOUARkUJll35KdMoPP9/u2C8wx2bTfpMAPqbGTiq3CPk7Gai4A+yF127tvySd+8rPe8aOWJ77BgFwWTCYAt5XlsO76l32p+pzXKGtz7F3Pf5ZKQtTzfQOllKOW0PKP2WnCXnqRiEpuFWwmjzcvf5yVqRtCK5w6ZtHg3FbK/Hh6kROdog3ROu/qv98b7ccHTAzlt8vkjPW/wjIgoBFWK6syuXWdVKVFeDOX5dtGPbh5ufuYvTnX4i0qQhkNCCw2aJM+/8TUqWrfk6UcFnSqk0elLuOQNb45vvAlUJ5v0eImpH+vqr0ta8+7nZ133KjBrp2rJsTcIHxR5kebShWzZzS/0d+Qgf/m/mzh8zsx91lWK6ifEumFcJorw7kFbyQtbsFRTuO+bAGbiLOXw26sZF0clqXptZgiAgIHmyL9RkknNmYqj5e4MtO7TMLTR05qIRyJLb3Oenu9BOAHYkwzW6f6+GX/xT2wu/paA9DB8xmWAklOawJ1ctuvpDRmDRho8SFfwr83YzGaN1xu6xePMXZ40ed/GIqLvvwNg1vrLz71hwzScF5q4XwzHDIRAEx5HpiZM/3MRH/vgDi1ue/TQSxx6iynvV9BTjq4mZhce34NsF8y8Sw2pUOc7hPMRbv0KVlWqSUxdNhoAyBDQme02vBjfJWbV9yOCWsr6RJnv2kkuEJ3vBV4hoKFnSepqzq20m0TqbOXYFRo+8veWRW1VGvE8EOUIChLhNHA3Op/nXfMZA7oJfEWX/krneANY6Z3psztiiH88jLFyxIkxUcIsn7+wr5lz0vmMlF73L6HcynTACGiQRpAjliGFPW/2vnbH9T2zkxNGHmMeWuGxtuzmN5lHS9ctsgMi7t3jhWd7mIy862hnZMKH0zCQFLStXml6lhF+zQfckl4WYfAv1hHaVjljvF3qadqickvkeDiw6CJT+33hrr2nuCkoXrAaujPW8dFfr03fq9FgHpQkLJCWGlFclshbTvMs+NCZy13+C5OwPcm2tJKpQkwHIz+ikSp6SkRtNnP4k7HkXBpdd++CyGz5vODkrxEA8wBo+SBCCXscY3PuAHt12zzUINW5j5qVE62yurzemw0QanwxEZMPM/fes4nMh46ZOjHQWQbf8NAlWk5RVehJpwRwfZIaQMvio+7u6SUiuGqQbTtJco1Tn7Hj/qM6bvQEyY8GniMgB6qZ1F5zkyadiHrse8ZbHBrb8Ol8ON5JpeIUtvBhSXp3IWyLnXP6RiJG36gNEGT9jZuky/MkxLmIyLNRkbz5JGRn9REXXIXvJLbMuuumod8kl1GP7HFsLZtbI8tgifPQZp+OF36VZvfUPM/d8xI1VAk0HMT7JOiVR9k4YBdXF89Z62g/t0k607zIAk45ljW84AI7aSP8f4Sn5E1C8z/3d5GMq1Q0NGoDXDve8rfvwVi4oXmx6ArNvJcp5xh336ZuCk0xmdph5rh7Zd2t7/Z3aM3hUpUtNWpoIO6xU7mLMv/i9/SJrwfVE2feNhztMpuswJtHkTy7GaiIqvIOZ/zDrovyd1oJF8zqfuRfCGuWghynNr42xgQPc8dJw+bzL3nsbc9e5RCUfBQguU9voTHXXMAkC3zOKlnzZaDvq5dF2ibTSqwH8BGiQAJxJdN8YgA3gC5N7wdZKF0StxWq0pyw22K/zVl9ESF99KzMT6uowfcFqu0lENjvdlbCP/rTtpbps7j7IOaYpbDBCttZm0TI5Z8P7NNJX3kgUeM79m3X2ZLuWSeViuGyrRicHeNSyzLd7ijc8UHTJJ0dQsIyGLKktFkg3EhSItOgj9/3Qdtqf/wirxgeZ2TPO1KaBa0hEFDXTyv91zrL1cqDjAOzB5o+On2BNRjbJXCurqiZ3SRwiYnvs0GfG+o55C2cvkb7s8ruBY41AQ9Ltma7Map3NzCYSfd8Y2/7rbKNrr5NnatJEGFNebRSfJYo33NIEf/E7XbBiYzKCFTCJT54mHp8ycwHGttfHeo8sa932iBN0BmW6R5FFhJG4oWad+3bpX3TJdujgV8gse5Lr6w3aOHWZVhKQ3J/Ynj09h55Y5stalMia97b1yVK9IlVf/K92hzQzL4h2PbG7+8hT/lnLLot4Cq9YQ0SN03U8x9cQ80AZEn2/G9h9/4WJQ4+qbAnpkAfDjscOLjjPzFt+6RFkX7COiMLu6f3kBe9JK1gng0RFUgjtY+Yr/RmLLpsfLPxV+/YHMTTaogO+qMgN2LJn2x+drOjwuuzVV/+R2dpI5Nk+WSntX3PtyXSJT+bMPudZK5bwxcMdyQz5OkrB0F/tSWiE9t3kjDYGiucsJU/OwhoXrOoNV3CfdmAlgWoeYs6AOvpi7OiDZfGjT+ksn08mNDDqSB1cdJ6Zd/b1Q/AtrnTBavKvGWOSL1w9YafoBHAnc2/vvMtya7v2P5UxfPRpO9O0jAy/MkYPPueMjg4GS8+97gnmrpuISh7l7T8zsfZjzlQ8+TmZGUDPxcYOf9r0iHcMhUZ73Wc3pfri/RVWV1fJANDRcXh5huElkTb/GMzynyVj+aafK+iuF+X+8/2/DDc+Wza0q97OMdjUIAxqaWcsOl/mr7t+N4z8DxB597rMavJv8MYUWbzjKTmSiB5jHvxIybmb7igsLQ82bXsQ8WiHzvRpI9q7V3c9N5pVtPr6PzB3/gtR6Q+Bj1Myq1xNQdDSSbC+FcCtpwL5GVkLABGQvB914jVFL2xyQZaI9Pjfn5Ev78vOM7PKLV/2wo+5jGL6dcFxQbhBRMK9ecGgfffo4Sc29u9+TBeYylQg9FvkZC2/xMxbewOAws8SZeydyt7IFLghbtwVx3rnMw99N9bz1Fjv81/jxruutofuvZIH7rlCNd//Hra77mXmpl+MVzCdymEPzLWytrZWvhkVSMdDRJhZcH29wVxvcO0bUuKGmOuNZMu3NzQsZfy9mXvnx+Mdi04u7OmnWY3fK1ZtP+CeWm6960Z79Hdv4fDvzuemX1/ujB64lVk1PWHbnVe692BqdRunKXpjxAR3cRnie37n9O5a2br1UU7nCMNgGuUgF628QqTPvfAIRNq3yJh9VzJwbtrpFX/PInbnQINwK2s2gDbWnHZ8SBggApRjk+HxsmMlsgHMd0nXX5xH48+PSMM8rhybhDSZ9Z9/TH19lVGBCqACSCZWvyH1qKajyO5uZvXSPSlv+Ua8dVvNwJa7nUxEDKUZY/Do/LOuE/75lzwCc8k7iCg+FcdhCrOOKgFcJ4nW2f3M6Xno+W6kd9/HB/bXC6P3kE7zQ4ywVoFZ58j8c94FIPu9RPl3M7MJkJOsRz0TgUq6taBOf4oqTS8cK54GYBagzoceOMuODBdA89lOeBBOIkHKUayteKbXlAUqEYbSGprdVeOebRLIkDCkB9LwwPD4kbAcyzSNVvL6YAQy2PAHxuDx/wEo2gFgF4AxIkqczgUF1wpgEwHV2m12+ve4S2fWpX7j7qvr1rHq/CYiB77e8ejPnABFDEICI7bPyTvrPUb6oov/hYw533XXTjVNSZlkOvjsJ9lWeI0KHf5puPml9SNHnrIyPbYnrqRS2Qu5cO3b4kbG0o+7oFUlgGrMhNCA8ZNWd6GePK5OugJ5AIqA8IWID22Id7UgFh5drByrNDE6kBPwSYOjw4iOjSA8OgQnHoMTiwKWBdtOQCfiltYKTJpAJMAACQKB4EBoKYkNISAACNNj+NIyhfT4ILx+BNLT4c0uBnyZsMkc8QQyR8y04BbDm73dX7qwE0g7CqCDiHpfdj1VVQLV1eO12GdSRdC/KJO4zKr3HXb3rt/2Pf8bylR9hmUI6rdNa8El7/XIovP+QLL8Rq7dJLGpVk/VcaNpsijJLZexzmaOLwJ6G1T39uLWrffrAKIEAdjeHMpfdg18ZWd/p6Fh1tc3biRnqorxr8HVEwCourpa19ScZCRkmNC2dTXU0PJYd9P74tHRRYneVr/fGaL4QAcSY2GMjI4gHo3ATsQUKc2GMElKA/60TOnzByCCaeBABqRhwPR6YHi8cByG7SgIcVIW8ngNCACsLGjbghWPIDI2BMdKQNkWwmOjTFZCa9tRwuvzeAMBZGRmwRfwI1gwC3EzC968WRF/TuEeX3rWYZFZtBvIfIiImv4ckBsE6voZmzbpmQZgzOxGsXNHFcKt1a1P/Ioz7A6SZKNPZeg5F71HmKXnNkfBFwfqXuzGppdvXCnAmgw7TWSgFAH7u9Zo83v7Dz4E7t7tpBmWDCEHJevfQbLonO1IZHyAfHkHp0k6z3idJ3nqtTDzWUA4x+o5cGN0eOAiPda30h7uRF/TUcQGB6DsmCI7wWnpaYbwBeHLzIE/uwDB3BLYwgPlDWhvehaZhnlYBrJDwuPp0PDt9gZ8BAENfwZB2e2Q6XsBRwAmu75h+BzAKEAsDNuJg22niKHXWSP9rK2I17GcVU5oCD4dF4nIMKJDPUiEhiEiIwiNjiJhK0d4AzKnoJgyCkqQMWcxbH/uqK+wbLcnr/CnwKxDAA7MZE1yfMNljl6EyPZne+p/pQKhHqHNMQ6Z2Vy87hZplK7/HgbMb1F+fuhM17JKAdYraFvjOgdz5AY4x/5Pde/M6dz1KAtOIAGfKlx+mZE29/weyLybiIobprIYz8wCDQ1iPLLfdfVGbwH0WVbbgTnRUOiaaEcjrKGjGOrpQnSozzEEjJycXARySuDJn4OIvxDSk7YtPTcz4U9LD/n8gUeQXeYA2XsBdCfnSevrNkYkwdqZ577v6FogutQeHTo3MdSH8OAwoiPD6zLNWH6i+zjiQ52IjAwhGk8kKJDhyS0qJl/ZUhj5c5GRX9bozyvaB0/684DxwiDsg3mUN8a1tTIZSjFtGdd4RDpz37uRaLq14/nfZPhGmoVkgbgvhwrXvh2ieP1niUp/NL6hTYexoOl5M0/EbDnMA0sBen+4Z+uXQseeMOTwcbaV1J6y1TJ/+VtiCCy9gijjhaSmo6bKTXXFc9LjhwfMXAaM/kNsqPdt3HdkSaKnBX1NBzHceljpRFTJ9FxPdslcpJcugjIz+4O5uUeD+cWDnuI5o0D+r4XheYKVg78UIlVVBbF8+SbatOlTyXlT4T40NKCuv583JV9XB2DTpnxyn29IvqQBDQ3uRlJT85ebFzBzETC4yRkaXB/tb8kPD/evkolwsRpqw2hXE+KD3TaIhD9/jsyetRiZJfOhcosQLJ03AFn2NiJ68dSFPT2ZFWfpoefbxw7+Pi0xcFyzAJxAMefPf/uwd+557yPKfWyqzesZCVin3lj336MXIHLk0eGj9emhrl0OwSZPxhyRd9YNEZm+4PtExVWTfSc6qU9V80kWyefB6X5HuO3QLehryW3dtweJ5n22YycYmXme3DnlKFy6EvFA8XB6ZsGj3tKFfwCyXiJhdIBfvo7dE7kqAiqECzZ1PCGq/nUVuE/EQTU0CPej+rkuGYVaWVmnTnltOhBeh97j14yNDFzNox0rEr1N6Dh2DGq4P2GwAyer0Cict0imzVoyECxZ9LC39JyfAdjn1mgHcX29REWFnuoHLRPyIr0I7Xl6YPc9F6DvRWWLoAh7ZzkLr/6gCVF2E1HZ79xS5Cus6bSmp31OmrswDhhuWebem4HoT+OdW/z9h58Hx4eVSC+UhUsvg5m/5v+A4i+gri6GTW5U9mTWp5ij70Gk+5axpv2XOe2H0bh3GyKDfQl/WqY3a/5iZM+aD1/erLFgftkuWTC7Hsj+DRE1Trz3fBKc9GS8XjQA1Q0b9csYmTDAauBjsEauDve0XypGujOH2o5jrOkwQgM9MAwDRXMXwFu6EMEF65r8ReXfEoFZv3TZ48kcu78nPOLMM6ves6CGbg/t/tPZY+0vatJRivvmYt7lHyZ4Su4kKvvAdNFmZxxg/bnPP1AGODfbw8dqRo49ZcQGDlksTTHn3BsNZKy6m+T8907cySbL905+pzTAuSLevPVD1mDHdUOHX0Lvkb22drTImbtYBssWIG32wlBw1uInzMzyXwLe7UTUfeK9amslNm0CgCml7Zxglg0NNLEKBzOXANblTrRnebyr+W2DTYcWWt2H5HDTXshExMkoW2pkLz4b3vLl29MXnv1zIOc5Ijp8KvueYswqA87BberIY4uGjj3tJJiFzF4oCta8w5KZyz5OlPfL6VzNY0Zl/b88ZqvvrbB6fqL7d81q2ve0AitdvPhSM1hy7gPwLXsfEY2NHxmfMWaYFNOZI6WA+udY19FLrM6Dqzr3bEd/02Hb7/eYeYtWwVO2jDMLS+9OL19aC6NwKxH1nHgfN25JJEFKT4/7WG+grp8n1rBKpmAtcoYOfGmo7fD1sfZDmcMHtiESi9rBgjJz9vI18BQvHU5buPoxiKx/JfIecFkmE6qrQTWTl3El3WcGkAkc+33syFOXjhx8ytEcJ8pdKkvO3RSCb8F7iHIenK7MakYC1sndOhmzFRtZAF/8a7GunR8YPdKASKjDmrPqIo/IP+cFEVx7TRK0kkGXbw4jcScn8UkxPX6DPXr0R9Hm/aUdm59BX+vhhC8j11u+ZgMor/xIwdLVL4n0eT97mdB8MrhST/Ma5a7riAqeyJaYuRTof1eo/XhVrO1ARse2BsT72xO+zCLvrLUbEFiwJhosm/9P0l/+E21bJ9jnZCziN1EOYOvoHRjc9sHurffZSltGVvn5lLbs6lF45l5DlLn5TG6wKcB6k/QA99+R6/TovtpI+7O+rpZ9sdzZK/xZ8zYcMdKW/IIo9z/eDBdx4slm8v+r9MjBjw83H/xU19YnMHBkf9yfW+Sbc9EVyCha2B5ctKoGyL+HiMIzCaReZfyorq6OKitPuNBzgYF/jHcdf2eo42BR+0tPI9LRkgjml3qLVp6PwMJ1e7Pmr3ouDv1ffspudhPrJ4+e514TgQjM3PhT3bnl493bfm/brEVgznpRsPpt9ZD5XyIq2Dkdg6BT9mcTokqMtwpjHrmK+ejReNc9vPexT1iNz3+dWe9k5o6fjZddduuCvzE61YRJuoJVR33v3vt1yy8/w8//0wWJZ756mWp7+Ls8dOiRHub+OmbrvIl/Ox0rD/y9C/2UMZ3DHPrJaOvTB3pe+F/e8m+b+PkvXmod+o8Pcv9zt7Ma2dfHPHLVRJfzTFf3GO8mxcxe5vY/OL33cutDH3Ba/vhOu3/HvzHHdydCHCoEgO3bf2bOlHubqlyJl8W1+IHu7yB8+LPtOx9FNBKJzz/3Wp+Rs2QzUFBJFOx8vXeyceY2wpydiVBl/Pi27w4dfjHz4OanbJ/pNRetXgvvgrUqc9X6/wRKfzAuoifZgErl0r0q6xInmTRnAuEPRI5vqwkd2ZLVsucl2KEhK7d8kafk/Lcga9WF/wkU/YqI9o///Zka35P5gZ3fhDr29bYnb7c5FqP8RRuMwKIrx2CUvbWu7tEXN82bJ2jdzKlllQKsU4DD/ffALYg1fX+obWdma8vRxLwl53kzZ63rg8i+mih71+vhHjKz2LHj53Lduo/bzP3fxNjgh0YPbys7WP8gQoM91rJzLvTYJWftm3v2+jr45zxARLvHwRVuTFSqpvvfoAMl/z8L6P5uf9vha2N7n0tv2fESK9Z66Ya3yJyVGxKewnl3DCD7y/lEoTORBXFyA237iTVy5BNdO+5zdGKMZi25SJpzLnoeTt5HyZd/eLpEr6fs76ThyX8vYD6yU43ez4ee+lK8e8/POWEd7GHuWfn3Fpyb2PyVeeAz3P0S77nts/zYly+O7fzRe3lg253Mo4f+l5kLJk7i6dB78czfX57oKs5iq/lfBnbVWgd/8Ul+8ksVsS3fe7+j2+uZw60/OikF8JvW9/KkRNFxC/NmPv7UJ1Xrn95nx1rvYFZHnupmDk7YuFKWshOlV9DW1uZn7v0KJ7Zz49b/4Z6m33FkdE/936pnTdRWmHkRDx25faDhDt5c/bbEs1+7mvuf/G+Otz63lzl+w4m/2b7dTGlUbwhwiQn/P1cN7ts1tu1O3vHdd/HzX7ki2van/2C7e9tmZr5oIit+Q79X/fhmOXQJx7Y4nfWftpofuCnOA39k5tZvMrPH1V1rU2CVsj932U7+u/dbbB9pHup+NtLfs/29fwtgvVwE7vtc9NiT0c7ffI0b/ukqa/sv/pG7d907xk7Xfa67AnB9lZFiVG8qow4wD3wjfOjxtubffYsf/dq1zvbbPsnxtieYue0nJ0tt1xtv0HdJMquum9naMdb60tfUoYc/Yun+e5j5+GFmzngzQHOa6wIzYUKfYETSPSb/2zSJ5GOQrZZfJPb+gV/45o36+a9cYo088V22e3fuYebFp74+ZWdic+J8q+/QHwde+Dm/9O9v5We/cXVi+LmfM4cOb2HmBae69K/P54/Psegcju2KDO75Vz7w0Pvi9sgDzNz5AnN/CQOUYlZ/4811K3a6ybIzQVs5ZVejv+Lv6OTO2b+RY3u39Nb/iJ/40tWJ7d//CI/uv4eZj93NzL6UTjV52Jb7/87PWY2PDjfd9f/48a9cZx2rrWKrraGVufMEw3492M5JsOo5j/loa8/eH+qjT33O5shjzNxyDzMHUszqbx7cKnEqhZ3ICqbzYjtV9/hrGCgzr443P9Fz/J5P8+NfXB/b//N/YLt3Wwdz/G1vlj6Sstd+3+rrq8bdxHIe3v9Q24P/xS987Upr5/ffyfH9f2DmsQ+/HvdtfPNnZj87B1vCbb/gI0//Uzze9yebub/mZLef1Nz4m1kG89AqJ7Tjj/2tTx2wQ0c2Mw/8nJm9E3eMmc4S3InI5Iqkg98e3nd/dOt/VvKzXz4nHn7xZ8xDB25zY77Gg1dTrGry3cMJmqPT/S/RPXW86zvX8+bqqxO9DXcwh4//mjlW7r52u/k3zJGTG5pz9OGxljv52KOfSfBQPTMPXZeaG383u6gSzLH5dtcLTe2P/QsfvfP93PHgP3G0sZbjY7u2M8ffyczZJ/+m3piJO8NJYGeTneZnwvt/x49XX+XUf6eSY/v/xMx9Xx0/hUxpVVNg46mqGr+fa4Z33vd8y+/+hZ/76oXxgYf/jXn4wCDz6Ll/B2P3MR//9VhXLe996htxDj/HrJofSz6fOnT5O25c0s8eunZk20/48A8vTAzcdqnq+PlGte8nlznH7/84jx6+jeNjW3qY237AzFkzkXGdBKtQAXPrbwef+xk//cWK2P47PsPxlmdHmPma5EspNRmn5CaUpbp3PtLz8Lf5hX+5LHH0V19mq3frIPPIx7lts/+1yiInNiyn8/M6/DzvefpLmtVOZh78pvse9SmwegX76087vD4okqSEITxso9CwYPXt0709B5gK5xfOXnbRZ0Xeyk3M/b8E/HVEabvGGddkKxT3ersQyfSedISPPNq/4/E1Wx56IHbWBVf6yzZccQ8K1v0LEbW4rkalTkUoTx1L1qGSRDQC4C3W8LF/tET2fx3b8qQzUvez7HM+8sWfYtbKESK6J+kevkqqTAMAIDE2psNjcSxYcVUbROl/EeX+yAWqCqTmxyvci9e+w1QD+MpiNbz7jz1b/7g42rjF8sCWPoOEhyRBCMRYcwSkjYIlsnjZxaD8JcqbOec3gP/rRIH2CbvVtOonNyEXMQP9+/+ja/sTH9/3xL3RVVfeECjc8PZdIm3B+USU4Pp6Y2IBupRNPWkEdXWCKisVR9v+J3Tg+c8dfvDOmKew1CzdcP3RvJXX3UhEh19rqRr34Kp3HVC470TVDQZNpya/J9qwAXg9CMtfc0Q/XvGwGLEjzyLcuKBn/0sYaToAf3zI8RtaSpNJSkJYGxxhv1JZs+XcsyvIzF3QbaTP/S5gPk2Uvm8C45ryybvjuWbMo+cj3H3v8T/dXnJg50vx865/v69w7eW/QGDuJ0Fkg2vFdGuGMFNB68CBOnPFikqL4x1fQ++hbz1b+3Pl9Rhy1TUfhH/B2Z8myr/1r81BnE7lYVyWWHfa+T6xq9UbClgTBzUa7Zrj92dfC6vl8vBQy3X2wGHZe2wPeKBHecmC39BSCsAiIK6l48lfYhQs3QBPzgIWmYveBmQ8SUTxqX6jTjKroUsw2lV39JG78w/s3OFUbPqAkb3m4rthlN6cBHlKJStPM6blNqvVwMgXI03bvrPz/l+wqQ2se8cthjF7RRUZBd98LYzalQimRzuyU6tjAARmvQaq7WJE7HxkFNURpe15UxjWxC81cXCZE6uBvi8khjou0yMdZcOt+zDauof99oBK82lpmkRxZfKI8ivKmWNkz78Q2bNWthpp+b8ASr9LRAm3+NxymkoM5CRYxcoxdHTz0cfvLW7ZsyW+6qpKs2jD9bfCyPvn6urqRHV1NVJgNW2BK+l1DHzN6djzrR2/vc1W8IgLbvq4RPHC95BR8NvpXrL4dEDlhuyMvFfHOj822nFsHQ82kz0ah790OTKWrv0kZOn/4c0s2c1VVYKZjfEj3+SXzGe2L1Mju78f63yMh7Z9j4/VfpCP3X6103vnZbr/t1dw611v4SO/uYY7H/sUO+33sh3etY+56x9PvEd9vTEVjvq59kS6TjoP7Dty5O6v8wP//NZ4ZP99zDzwGXeMkIqhmQFMi/fXJnMMx26w2xv4he9/0N76vZsTqu25BPPAlSflj2l6/S/LDmA/c88nnPDO45Gjtdz/6Be5+edXc+v/XuR03Hp5vPF3n+Zw53OHmdkzETveUIb1SqLay1tQhS4H+m8K97Zfh+G2/OGDDdCjzcqQjDSvT1haIMx+5StcYBQtPQecu7BeeEv+nSjvicnu048zTA73FkEPfbnp6fu/cPCl52MXvf0mf+a5V3yNkP9vvGOHgbVrnZl20jNT6zONu37MA59RzTt+tKXudisrr8RTft5VTwSWXfJhokAHu2o6T5f7fEp9sXyg5x+ccM97472H5g0dex6xrmadrsIIEgtDaMQdjxoOLkD2+nc25C26+nKuqhJ/S+MPen0vAgKow4S2VPOAoW9aI8eudfoOZMb7mzDQdJD9OqYDPlNYmthiQ2fNWmL451wIT8GS/4Fv3oMgPE0g5vp6YzI1vzyZmvSFTMTD9b0v3L962+N/iK5/9ycDBWs2fpIo96eTtZnBmzEuRDX65BhVkxCkeIbAF2/fbtK6dTZz94ecrkO/2HznbXYwmGWs/eA/hJE+50qi4Etnohjg6w9UJ8V0t4LF4L9ZI23v0UNHivv21yPc16j8wqYMoYWpCQmbYDmOGnV8au4l7/X4F2z4JqUvrvpbXeU3xGXh2lqJ/PwTPeRcBO69AfHoVeH+He+I9R3EYOt+yMSQ8nq9QiiPJi1F7ryzyJx/HmRm2VOQ5d8h8j8JAFVVVeJMa0ETbxY77X8Y3PrkDc/fXxe/+F0f8GUvPecP5J9348wsW0wYb2/PzLlENDiDXUSTiGx2+j/NHft+/MSdP7TmLVjhWfCO92+Hd9Y7iQKtU7FnoHswkE8TGNUcYKgy1nekUkSOrevevxV2X7NKEwnysy2k1ojarMOOT7M/30hftBpZ89bAmz37WQTLbgTSB90N7q9fJ/TGXmiVAF4ONMxjF0H3fiLS33qtGj6W0d+4FxTqdbKMMdKsMWIUIX3+KplZtgq+jMW/hDHvP4jo0En3E2cEuE6I7Fbn7eHjW295+q7bEivWV3jnXXXTT+Et+wcAGtMsvuw1u8c8PDfcd+R/TFNf4JXmgUhCcTAtrx7++d/GDOvis337dnPdunU2Ox1fco5u+Y+nfvV/8eXXXucru+Da7RCzLgaQmCrz5NSYSWbOA4Y+YIca/x91H8juP7YdsYGDjp+09BORciRHbaVj5EGwbJnMKF8DT+FCeHOKfwyU1wJ4YcKp+d90/fRmTezTuIvLgP5qa7j9Koq0Zwy3b0e474j2aSJmh20JFC45V+isJdFg4eo9wJxPEtGeM6FvnYi1Ur3fRu/xrz74o+/Ell640T//kqvrKH1ZZbLF1owDK6CagGpzsOmBbYm+rSsTI60oyC9Ge/8wFq++HpS1+P9RYOG/zbQWVMzbTaJ1NtutNeH9277xzD13RitufE8geNYlvyaz+Obx5yfxvZVAwwRGFauA7nxrYqDtZnuwqWDkyGaIkXbHNFiQIKHjUY7aUltpc2TOwjXImLsClFa0w/QX3w7kPUtEB14vnfNNP8Vy26VjInAtAIbfHQt1XCLCzZeHm7bD6TmqCaM6JhNQ/mIjt+wCmIUrI4G88keBnG8Spe9lgMD1EmjQf08g2mvZZZK7QoHVvrn5+bt+auZlZ8tVN36kC3krVwIIYQY2hTjJrjizfddP2qNN9wVyxDA5jsMxSlOeggpRfNY7dxqZq8/9e4MFpyaYQxKgONL6++i2J2544clH4hd++NO+wNw1FUQ5z9TW1srKSaZ1/nkT38QaoPOrGGt9Z6T7IEaObIMe6dBBk0lrxTFH6rgIiIzMApG/cB2s/GWOL2/O40D+7UDg/hNhDrW1Eps2AUSa8PdF8b/px610ssmlAOqIiI4D+FcA/8o8+j5v/or/5khLntVzQMRa9gFjPfbIwcdALVuDxUvPv5EK11zJ3P1VoOjWk01H35jgO2Ym7NghmdmDnv3/0fjkQ36HDL3qnR8QyC1/HxGNJNnDjIuzcsGqSgCIpOfOPqT6StbpcD97hJThhE/nzVpkyEDWFvfV1QKYOYCVBHLN1dWE6n/+fGD9JUtmjQwufen+e+xL3h28m5mvRF3d4cmgZ53wflwPIdk1yr4WuueGaP/ma2n0QEHv3npHJOJIIy2UAIccyWbOfJk9a5nwli4DBYpGhL/4Dz7k/RcRHTz53ifyh183YD7jcUInco3q+pkqKxVzfwmQtwCqbV0i0v6vRvi4f7TzIJz+HsSiQ5bMLfJkzLsQnsxFe31Z5fcBJb8ioqZTBki/Pt8t2RsufPzHoZ0Nn36p/mnnvHd9SKcvPuf9RFm1bsLz9DkRnBg3VgeITa/CHE8Gz3Z8Q/e+VHPgmVsTQrMI5K025m74cBS+hWcT+Y5ORaH5dWbn+ejb8+SL9/5sWVFpoTHnghvukgWr33cmg0r/PCodYI5eDPR9nsfab7Dat2OoZQes2LAjiISyhCYzaGQUzELa3HVwfCV7/Tlld0HO2QNg74l+mSc6kJN+I3IiaZLdYPnyAQytACJv09GOjaHutgXCai8fbNsCjkWsYHa5J3fxWnDmwpDhL/8WUPQDIrLGGdffCyTj78E8+tbhXfW/3/HAr8WaqyqN3HM3fpyo4LbJrkP8tZO3AZAbT3PkXl9fbzRUVOiaVwAcZhYkhObEwdvsgV0f6e7qQumiCx2ZvuAKovyGmd4772SuaWIN2jbvrP/NT9TsNRfb86+ofCeZBQ+diYT4ieuMmQuB0LWIt3w00nt0rRluNgabtitKDGuGRlwEZCBnvsgtWQIrUOYECsq3w1P8AJD9AyKKTFwvwKY3XBqhybh4AIiGhgbauHFiMCqnAU3/Fhto/oAn3JYx1tOIgf62mCc911+05DwgOHevN31+HZB7HxHtH9cRAPzVYQbMLFFdzaj+9Icx1PSz+tt+poqWrJBLr7zxZgqU/2a6gdWEUyAfgADcE8/FABwi2gEAtcwSqEPlKRvBy/++9WNwaB4M/++J8rfNNLH9LzH1hgagomLFu/teePKO3c/8SZzz1nfa2avfsYqIjr5ZTD2ZRaKTLqsPGPyEtga+QmPHCsItWzHW3QSKjznMDKQXGOmzlsGTswgUKNnmzcrbDMz5+WlcPsabeBJMk3wxCaBB1NXdypWVdeM7QinQ+8H4WPsan+6/sbNpO0YHWp20tDSjaP56UOZy2/QV3kpU+nl33f3tOxCPHNh3/MFfrRiNOFhx7c3P+krPumQ65YZNKIvjjwE3bhsZ+1xbd9fC9p4ule715RQXFA4vLp91xwrDcxsRHf5b3CGkzB2PZEAxjzT9d9tzf/x8e+NBnPP2Wx71zLngPQDG3qhFf7K8y0Z1Ukzv+o5KDG+ikePz+pq2IDJw3CY7zCC/8KSXGiULz4Fl5nf7ShY8BOQ9RZTzu/G1xAwCWOAMhatM6hyn5ITXJ5hXXZ0gok4A32ZmU6Pj2wVLS2/Ii/Yv0CNNaD+8C47YL+Ytv+RzTnjbahksfQAovJWI4q/VNTlJ4Xu/PPhSw/LWox3OOe/5QMxbsvqDVVUQQIWeJmAlkmCVvz8Rvfvpg0cvr3thM3oiITjE4ISDoMeTvXrB3H88J6egsov5Tg9Q/yPg6WqcPhbuRPuriulbqPFvtk2bdLLS6Ddylp5/YXtj01nDLUeuLswv/RoFy7+YfM55ne4tAXXCDfYk5+Qa6nu3tkc+rIf2XN538Hkkeo/aSjlkZOab+QvOhT9vESxPUZfInPe4Dzn/RUT7T2FTyft65lgzTcGFRkCDHN8x2G3dvRqq49xoX8sNggYvOnb8RR0Ipou5i86HQtEfzeCy9wCwXm0RTRBJ16vOZxse+uVPzQ1XX2vkrL7oh2TO/tx0EdknhCQsahjovPv2+oa1Txw6bplZ2YYWLqobUhI7mq1YQgWUbbzzyktw08pVW9Z6086rqq83alKFCP8m15Boo8M8dgM69v3hgTtvs8+puDJSdMFNy4io+/Vgpae+B/PIAsC+wYm236BCrecPde/HSMvhhKlZ5hTOMdJLl8LxFQ568hf/j5T5fUCgjoiGJ7p8k8mtn3JZ5EmW5ExgQxEAmwFsZuYfAgMfX5pd9N3oWG/aQPcwYmReN2c+Aq/Gsk62VAoV6vCxe3Y8+idf4axZyFl29qMwZn1+PO1mOoBV8jFvd3zsyZ8+9dSsxxubHW9hvkc7gHC0u4tpACTI608zHEDf8chTtrd3ePkY80UZRM9NxjiiyT93NzpJHekBFM393rJzLvjS8R2bM9PLFv2Amd+TLJ38NwMW19cnvQMWgH0+ELrADh3/ioi1Z/c070F0sMXOCHrNuasu9poZc0HBvK3CX3KPicLfEFHfKVoXT8a8R2NqTwBykgtw/IjWAXArMz+ake8sDWR0XB0KJZ4koqFXdQkbGqSbcT924+Ch7eV9nZ18yfs/GYd/yUeICMxVmmjjdDjtkkTkjDC/o+Fo06wnDh+zPMXFHrYssDtLYWhACw1bAsQJGLZP+NKyjUcPH/Qum110KzOvAvA3pVgkT5MIrgqd/MgZ5T6Oi97fnLP2ohv6mo8t6Nr30qaFBcUt5N/45b/toILArMldD5HzgJ7v6nj3xfZAI9qObmXHGnPyyuYZhXOvN4nS9xn5Cx4ACvYRBX93Mg90vExMhZrMByVTvk5PcsEwAO1Gv7NIxmU1AXjolNedfhGBCRV1zMxG6MAT1x9+4Sln6cWXJ9Lnnv1hIuqcTgJyHcDMbDw/Gj7vyZ372EzLlmRrCGYoSQABjgA0MTQBBIYSDqSUsj2U0C+2d6x4y4qzP5FD9JOqZK7Za3VV6urqTlukMXnfZkRV1iRYibq6utimTVe9f+GGy35y8PE/rM7OLb2emb/f0FA98NeUXhnfNIgEMzd/yx7b/f/CA8epu2WfzaSNOYvXEHsKZHpO0dOQxb8D8v/vZQU43YooaqpUkZhWhcUIYLhCsnD/20BAP7+q7lTfIIkqHY62fHng+L4rc0vmoGzNBV8jSr9nnGZPDw2FKSm053UPDb73SF8PiYBPCAU4kkBMkCwBAogZHgUwCzAxoBLwmV4+2tXHzcPDHwXwk5rq6tewQAGtT4IRM1+IeN8mxOJHkF1yBDB6iOggiHi6BeL+BdAa78LzEvPwF0o7jtc37d+6KGvuoq9v3Fjzaa6vN/Daa0URMxvDAzt/MtZz9MMdjVvhMwmLztpgam9ZyBOc8wsg73dE9NJELW1cm5pqTVGM6Toh/kqR0mHmBYM7f1/V09nM8y+49ilv5tLv8/btJtaunZbickt3RyxMjkcbArAZgv+cKiXPwN2dgAFJAiPhUWob6OWkfqhffXwxLvBfGmvc8Q/H/3T728XYEJzRENjnh5GbZ9ktO18yShd8nyjj/pkSuyWEUEmt6MXSVRv2tjTesarj4HMfZx44RJT349fC6pNyCAPwjoVHK4M+QtGiC/pzcko1ZPZ9QMF/JlPfwFwlGhoqxMaNG52pHJZjIGXEzBKDh6va92wJ5M5dqArOuvA7RGQnF8+0jNK2LIuYXZQiIpcKgTD+O05W3qMTC4xAGsRaw7ZsD9ygXP2XmVWtBM7zICp/1vPoXe8ZfO4ZOdbWqNOsiPYykQ1BIY/hSezZcnH2hqvWMI+9hYhemAlFEJPjq4nIYuar5599/pH2nQ3B4gWrqpj5dgCvGooz7l4SUZi5862A53Ig77/hBvyGJ7CpZDjC1M/nFDMZqcabnwKY07Jv+3vj0TgKFq15mij9qQnPTUvL8gXNgEMwGRDa1auYXjnOhZmhtWaf4UFOIC1GRAlUVb3i+2tdbxBVKsQ8/xjb/uz7j/zyR/A2H3RmU0IUmGRkeKTM8RqiVDLksf3O8XvvTO9+5JEnmbmAKivV31rze+rpWbWCiLrLz7roG4WlS8TRl17KAux1LlDVidfwHtp9LH2OKL+KiEZcAKuVLphtdKaTNjijAauhIZ9AhETz81/pObIbuYvXjmbNv+ibbjTv9Fwgm9wGGsOZAf/Dhf40yAQ0kwGTGYZiQDNIMwQIRAALDUMBzASLbRRlBpEf8N4GALXV1fRKrkp1dYNm5tyhbVvfv//OX+lZBuCV2tDagk0MizRscqCVgyAZRn5kVA08WuezDj73W+bYgnF3ffrPwk26vr7egLfkR2mzlj4YGhsyhvc9+RM3kHQTv9ZGJrW1tZKZDbcxBBNRpZqOhxgzFrCYWW7cuNFhbV3Z1dz8EZIGl61ceycRPd/QUD9txd9PbdpERKTWLF/SsKS4SDnxhLYkQbNbqWicabmQ7bqKigBbChaOQ0sLCvWqwpLHAWDTK58QipqaGg2Mrhk7fmyxOTTKXgjpepsSLhwCgtn9DBbwG1ImuhvV6PFDlwLGnOQp2bTvOkREXNHfz0SkStZc+c/ezOxEb/Ph5bB63pcEnNe0RisrKxUROe6J4fRNNhczFKyorq4O/dyfbrXs+XT7ocO88NyNwl+45EHmKlHhxgdNS6tIgsxyae57+3nrJaJDAtqCTQKOFNAEOMkfTYBmAWUaiFpxZ2VOkVhfvvxWKUVrbe0r1wGrq6sDAIwePnLzUONxTvcY48khL78PyR8CwLZCwBOgnt37VWj3tnjyjWbGhDxwYJxJDSxcf5HZ0t6F4cb9P2HmRW4jD57RnlCKYaFOVFZWqjykX9rdfPhtps/LObOWfAlofgZ1y2k6a1fJsAYC8MJ55XPu+MQVl0pvb7f2W46W2j0tlEldSzDgYw3PWNhZKD3mO89Z1/PWJXO/pr/+DbFpE16p3AxVVlYqZg4mxkY2Jvq7yCQIfiV9ngBiQDLBx9D+eFRGR0cvAQDk58+Ivo4um6wmIurPmL38i0Vz5jvdR/b4YHV9lhloaGhIAVbSZvQp4XDzkYt7Opt51uL5Pcia81/JU5eZsUjc2LJb2pRtGI5+/+937EKP5YA8nhO7mIZCPDqs1qUVGR+8+qrQpYvnf5uIRv8Su0q6IwQgZoWHB7zklDE77EiiU1fdCYbF7s4pNMNgBR2PBWfebKzhZO/C/4m2bn73nqcfPrd5976zxjsRzfS6YjMWsJL0WjPz2rb6uz4ptEDZsnW/AE7mYs0E3YSZqbqhQc6W5s19zDuWzp//jw+8sK34SG+PGXLiECCkebz6iooKecn85dsvKSp8PxGNl/VVr/4ZQndvfoCk9EEwwSEGtAHJDAiGIxjECkKTG5wKAYKgmKMQLMxZCwBoaJhBZZXBzHWSa2uB2Su+GMzd9XCsr+lCYGw9gEfR0CDxOlVzSAHWlFuvpBM9e24ebjvsLy5fOYycxf/p5guymkGDwMysawAUEP1AAj8YYf5Tn9bXNUaGFcBUHsiihdL4pseQVbbS2M5svpZFU1VVRTU1NZxVPMsazMjWqr8DRjKuSzIDWoOJYQuGBkFAQQsgbtvsyS1ARn6em4hbvZxQM5MmZqWqra2VlZTxwuixZ7e379mysWP3S28B8Agq+mc8u5pxgDUhNSX9yFO/fif5/ChbddY9RDRWX18vZwK7OgEqJ0vp5AK48JmO7uv+uGPXmu6hAR6yY0IKgaKMbNoezLh291gouCwQeJaI/pQcx78Yo1ZdXSFqamq0r6T0p2Xr19/eeGynk0+GABQADQGGZA2lDQhNkKzgkEAMoIwFi7VZOu9nM3VBbto0HsEeeloebbq0v63jU8z8OxK0OVUUccYxrCStDnd8JDE8VGxkFXche9E3AHBFRcWMYVf19fXGRjcdaf4LAwN/fPrIoZUvHDuGlv5RhKLxZDQDAayRl+U/e8Xxw2dfOnf+F/ePjH1ieWZ6HREN1TLLylcErQrldtTJ/bUsX/AWZ/7yd/a3HrWzfYZJYAitoBnwaAOG0mBhoC+uLf+iszwZ8xbfShR4ob6qyiCqnHEuEIl3KdabBJD+vZzS2et6jux7W6xt97vA2Iy6OsIMtxkDWO6uRYqZs9q3PPBZqTTNXXL2T4mof6ZoVwCwndlcR2T3M7/318cO3Xb7I4/4D4+FFXzpgM8UMugj0q4cziD0KNadx5vUiwf3iwvK5/z0po0b/4GZP0xEW16pJhYRMVdVEdWQzcwfKg9Fr+h/sC5ztPmgle4NGF5pCIDhQLMNRw8kEppXrvcUXPfuobSzL/5qMsp9ZjIJZgANgmijxTzy21hPy9v3bX3xSmYOgijq6vLgFGBNd6uuJqqBZkZB+7FDpcGc/Db/nNV3uUygQs+MtcCSiOx25h/9cPPmm3/9/PN+RwplZmVLh5P5f8oGYTynlgBBwhMMCBXw4cn2btX8p4eX89tveCbGfLWfqOGVmBbV1OiTeW7Rt+Wkpf1oaPeLq3r27sZgTzc0a3gCXvIWl8iicy+QmcvXPhlccuEXiGg0dSJWoWprayWQ+UTYn7vDa9hrAeQSEOHqKgHUpABr2juDFRUCNTW6v3n/mrnLV5oJ6f8lETW5bZamP7uqTepOo8wf+P3hg5/5zRNPwcnIZBKQttZgOR7iLvCytGfSYABKA760TNk8Glb/c9993px3v7uOmRcR0fAraSuuRlZvEAWeBbCaB5o/FFh3/idCI0Prw6OjbBpGd/ac2TsyFy76IzxFv01WhZ3xOg0RcVVVFVdWVg63tra+rTDDWA+gi2dIzbC/ODYzySUkIu7sPJyXbuCW9IKi24D/HgWqebrv5lXMAtXVqK6uLnuos3Pfv9x5Z3DM6wUbhtQAFCXpFcSfJdswuSWThWZIBiAFEuFR58YVK40vXnv9vfOB9yKppr+sMNwE14WZcwDkAHYRhlo/pwW9E4oBJR4RGVn3w5dzgIieP4UJptqDpWKvZi5gzeRJDwBSCD5o289U1dZd/GTTcWVmZUg3U41OlJKZkEQ4YYbol00WxQxDAGJoRP3Xh26RN5bN+qgEbseELsLuZ1YTUY1ma6Aq1t3x2d6tW4LpsRFvT+sxDPV0gxyCPy0TuaWz4Zu9ECo96/elF1/8EHy5LtOaASVm/or7J1IAPkMBi5mpoaFBVrhlYafs7pXkRPxqu/B480wAl//q4KHHv3FPrXLysqQNlwIJEkmh9y8D1vgHCDAMBpxYXG0omUVfv/5tT67KSL+qtpZlZeU4YLmNZnm47cuxI7u/u/PXd8DX14s0J66EFySFEFIZYDhsKUeF2C+4dLYoPfdc5Ky5oMG7cNF/kpnz0F/jHqbYSErDmrb6AKZwxDAn3TuqqdFcVZWMpaoSr+Ta1gGoJOLDkfj7njy4n52gj0GAgICh3WQZTQwlGATCy96B2C2PzCZIC0hWICjYgiH9frG38Ri/ePDAemZeDuAQMwvs2CGJ1tk82n7zUP0T3z1wzx12HsjINDxgj5In4FYyBAR5Da/hI0Z8uE113H9c9x7YU3HWhz5ZwWxvJKKG1+ge0oTSOairrNQpvScFWCk782B7omCbND3jJ3HZbh+5mtOyjmqXhWX+YtvOtXvbWyH8XqFwUq5i1m7hPj4FrJK4IsYFKkGA1pDMYBiwCBT1etVzx45nrV606H3n5eR85eGjR73XrFuXYLv/bR2PPXh7y+9/6xR72PAph4QDOMwve3NFyYqnIPgY0u/xy6HGo/b2O39hLL0J32bmCjQ0vBbWxCfHwf3O4+lHKdY1vSyVBT5VmFVVlWBm4tjI/LFdm3/bt+3JHYmjWx/t3vV0U6R5123MHBh/zfjfNACyhki3AR88Mja8vDsRVSyEIGaQY0M5MThCQRGfdiIQCEITNAGKHJBQMBwLXuUGfupgmtzS1q73t7V/hJnPfcvChRazdWHkwI669vt+K4t0VHrsOIETINinc2vdSagZhgOYDlDkMUw6uk/1PffUBeg8+h7auNE50VH6NO4uM8tD8fjnnmg+3vh0Z+cDT/f0P3L/wUPPHewbunYmJbOnGFbKJpEb6ApLXM2idfOjt4eeq7/E6e1AWl42Gts6MW9DxUfmeoJ1Zk3N41y9XAJQzCzIfVz+4tjIV5/ev1vJYFBCA4alkOEzkJGZhsaRQWjTC2ZxIvrqZZ9Nbt1kchzkmgYuOnsVXtiyA8rngRZEI1qp/b29eV3AW0uJtjh9B77X9ej9nqyRASfNGzBiwkBE2wgIAflngHjyMxRpEBGkZhSaEH1b6rXIL/kWMzcA1HYqW5qQZlX4p/qn/qNu1xZPccmca5UWiA0O4rpVK5dMCLtIMa0Uw0rZm2dVRFSjAZRBR9aOHNpt5w92KHlotyqPh+340WNOdGBomUurTtSQIriLdG5zb09B59AwhOklyQREE9i46mx92YrVQDQGIVwWdboVPf47qTTSLY0bz7sA58wpYyMcgkkMn9+HA20t/NKxYwYzF/fs3Xd+aNduneHzSZuBEUhlzl7I2p8J6JdLSuQ25IEDDR30IeQRHJYSUjjCFxvU0ZbDs0KHd32OCJysVoCJ7BEAosB5g7Ylu5Rj7xnsV3uH+p2WSFgNJqw8AHmnYGPKUoCVsjdeu6rRyfSh1qyCWXV5C5eYsXBC+Q1TdiXC8C9fbGSsWroFAMaz+huSi7QXOGtXSwtD+llrwIKNLJPw3vPOFSWmgGQBoaUrqJ+iUTMxCBoeTQAJSGgUe01UXnIxZYLYFgJkemTnQD91hYZuQmLsPeFtWzmNFWtp0oCV4MyLL5ELPvU5sny5gKMhyYBgAZEsKQMSiDgM78o1KPnAh6nP9CMmJAI+Kfv2bNX9+7Z/lJmL3K7cf+7eSUBecd56GYg5LKWf2PShKCOdVs2bvRlAU0p8TwFWys6E9fczM1PmovU/nXX1NaNDc+Z79sW0zl57sTn3oqu3ABk97oLe9LJzvraRkdLm/gFyvAYEARyJ8gWLFmGB6WkzQEqSBDGBwa+YoEYMOFrrzJxshMORJ9eUlP7qqnPPp+jIsHIkMfuC2H7kWGto19az413tFJCMaCSqxdzlNKvixj8mNO8xhA0CaUwQ3smFLGgWnPBkIOv8q2I5Gy7DoCWR5piUbcV0oqspTfUeu5wBmsiyksnb4kXgT2vzSz79meuu96QPDYrMkSHxqeuuE5cuX3WEiFTda+g8k7KUhpWy15tluWWHBRFtZbauKks4P5ZHjq1dev6Fv5IlC29xwxtARG7ScEN1tRYAt3T3zu4KjUH7DWLHRrZmXLp0RSQXeDcYv/N7vLPHtOJkAuHpNTT3G2h/wC8StnMkH/iXtWWlVxfskvlhZdNwXMMcC110eH+PQH8npCBS/gykr7tol7nw7Hf1P1P7oFARkCDWE1oSuZVGGQJgDQ/ByHx32SVX3tzR1PwO5+Bune0l6m05gpHW5i/nMt+V1OZO6FFJ5qQB3NrBHIn39H4/r6DAd92ChV/KBH5Vyyw3zdQk6hRgpezMu4Y0nlC8hZnPLbkAC4joKOCeIiZ1LgBAjRvykPazbTvWdY6OQQQ8AnHLWTFrlrG4rGQzEb145759IZ/pwSgzQ+AVZWlXjGc4jgOvaeYQUXjH4OBv15fP/fwTzS2O30wzRjtbRfdwExZLYDhs6cxLzjVyN6x/kKS0ux++e3UiFIWPhNu8lVzI0nBdUR8x4mMjiB463Jmx8uwv564798b2g7uoyPCSGOjnWFfLAgBziKglWTH2Zd+0trZWlhH9ipmfAGAQUVtqtqRcwiltDBDX1xvM9YYbaDnlQUufACtmSrbFQvL/49e3aixuFUQsm00SRIkEVi1YiNL09BeqqqqE3+MxoU/2qOdXGUDWDK21zcx0dk7ObaUBf8hra2lqhwM6AZ+KQ2ogAj9ln32e4yuZvZWVuiAALoyFEoqkEC/XyNyWXyZb2utEEI2NXAGgOWPxwm5VXkYRzexzNEe7O/0Y6nYPFU5TE6qyslIlk7u7iKiNmcV0Cmdwr6feSHXPmUGARQDTxo2O2wm3RidjeGgKgxaNT+DTHNkLABgCLhjTDkBCSQEEAVo9pzzmB/ZWV1czC7ADDanJ1bGSLerHcwsZgC3dRxMEVhq2o5DsfXew2Bfcnp7uJZ9j6yx24EUcsYSlPEtXCCu74NtEmQ8CI4uioz1scoJPPawTcOCQgJQC9kA3Rnv65hER++cv/kjx2sto1NKQJjja04nEUOeXAaD6wIHT4molkaqqqhJVJ8GcpwFQUTLSX493cJ7pcWUzArCSN97rDDd/iLn308xcRkRqKgcWJkHjL+ozccAYCYcAEJy4rRYUl8jCjLTDAeA+U0gOx6OJ06UPnnYMCbCUjXAiao1/hQVz524uDqaxsiOczYwsCxwRUsgF8+NZq9bfBgCqf3h2uK2TfETQzKdXx4Qhxwb6oG3rJmYugJH/ZPb8xcfMgmLBkNoZG0NoYCCfmb2oeeUi7zU1NbpmmpwIJlk0u7Fm8WXMYx/lcO/q5JwVKcCawmD0l5+vN4iI44PH3hPvO/qLoRcf/vHokacOsOr4GfPgrOk4ARqSjwmAHa0BIVjFLSwvK8P89MyfEhHbWqXHbSszblvJ/s6nxy0x7jESKBSLQhAvd9uog9fOX/jCsuw8CsZCIs+y4I0pTSWllLvm7EMABpjZG+1ovzHa0gqvMMbZ4J9BliAJr7IR7jjuARAkIit9/oIf569ZCwsCdmgU8Vh0CYCSGrfj0bResHyy3n4hR5q+HTr09O7hHQ/8vP3A5seZR3ORTHp/lQ1aTEc2NmVvPCfjDsf74L2yj++GA2gr9I7hY1tVdN8jifC2P2Qk9j71MYR7djDzrHFdaLrdXAeAoxUUM3tJirKMjOE84N7k0+VCyjnReAwk6NUntpQUtuKwlSpHMmizGOhcmlc4WOww5cVtDisLaatWonjpyu8SUQKAP9TVXWoNDUN6TEr23XvZXWQQmEF+th1fdMS0mvZdCADInfOIt3xh3DI9hlQJWNEQv5rMNk3ASrrzceQc9G/bE9332FcHdzxoDu542PZEuwoQD53lzvmXh2uMu4/jG/S4W5wsN50CrEmhSbk7TS5AfMLHn3CD3CPwSgUgw/DIC8gKyVzD8RRYfdy//TFraG9DvjO45y5mNhoaGqbUjvRavqu2FZRSYNbICqRReWFxM4BQ8umFltZwWGvgNInPp463ICitEYnFLbihApKI9uZ4fb9YmZtD6YmEHfea0jt3Thz+oheTkLkesbFsTkS1Fqf7vhoEDWaGKQTUYB+F+wfekWRwTRmzZ+/NKp1Fjm1p7Vj4S84rMyi5aOnVWTcTMxuT7X6fZFaRErvz0G/7tz1cGN3/pJXPg8iWccr2GwxHrXZffbIrNnPVCfeRaKPDzOnMvJiZZTJBnlKAdQZvKgAkhg/8aGDfIzs7t9TtH9z3wLPWwO6vM/Pa5GkZjcfrJF8fFhIHfIF0EJtaCVCGL+5JHHzOiTfuusgKHfnvjRs3OpNhPP7Sgjuxi7pR78y1tTLJLOXpXu8zpfaQwTqe0GeVzeL5xaUPwi2+AACNI6EopPQKBiULbNGJn5PbggAxQwJgRyISSYynHGoAOG/hrF+WsZNAPGb48ko5u3zhMQAdAAijbe9M9LSKICW0hAMiBrMCEbsxFMQQlIAmADIg0d+LaHfv+qTrqLxz594RXHk2QjZgaj2hLFD1KWNSbxCBk4uWk/dd1p8maXp8XhCRM5mEeWYm1NURM5uq+8CdoQNPz7e7DjgZHvZItkGC5EjMBtIyn3H/wu1D4IJcjWZmP3PfhyP9O7/Vu/+BzYMH7j88eOSxraOjxxe+1g1uKpgxxcCK4E7G7O5d977PbN2a5YmOQHjNImug+CKe1fZNjjT+koLzP4S6OsnMGqgjokrFocOHvL7ARY5yIAwBsEKGVLJ/3wsqMz3jE8zW3UT04it1gnlzrq/qRMG6U+tATQiYHK/q6U26XS/bnQGgIvk7E0jPSEsjjsTpnPnltMLn2TFBqI/G43EgGWn6atNZk/vBCaVEct44VVVVYk5u8aFMr9wb1s6aBXPmG7kFs/84DgRjPb3rhtpakWWYgkmfxqFzQ0YJBAEQJ+JaDXdmATgHwIvCV/zTzofu/gDn5Z9HXtIAspi5A3BDGyaMyXjaTlryjRURRU+OaY2e+Hpm9gKDNUDkh0RzuiZFcnRdnaDKSqUijXeo3mOXRZp3Odk+GFo50IYXrAVJXwBAZuTPGVl4NWJHfu807Z6P7kbQUC/s0R6VVr7ybG34f0iZC97Cbq2wKV+1dKoxLOFyAefC3Jz0rMRIhx3Qo+wNdSiraafTW/9b7Rx//oP24IF/o8pKVVdXJ4B57jUavq3SE4CGYgEGMeCBRTkYodCxzUZscO+DzJy/adOmM0ahkztlLnNv0enA6ujRo17moX9gbq1TiV0HlHXgAebu25gHLj9Fh2MAKAGeDMYHhlekwTvLI54F8HxVknXEgHWG1wubtWLh0qVXSs5hAoQgEUrEtOGRJQBWAsC5555rEhEvXbxka9bSJYZn4bJhpM3+cfI7F412tM51+rrhkzJZGf7E9SRDJwRAhlsznjVMdlgMtAcxdOTfAIAdB8WLF/+Xd95saCNiAG2fd4Fl00nw2c8e5v5PQe3dHR18tinc9WizNbL5KHPrHyyr5UvJMR1394mZ01R4570qfvifBwb6P5U8ppBndiN2y0EzD19Go53v797xhJ0n44Z0YskGIJphmNAkRwCMJQGOgGow8xxr8GDd8Nb75w+8cK/ttO510mIDOlsyKBbRksfr+tRNC5dwqkW6j4PJDkvLZpGWU27Fh9lHQnqkgSxDo2frn+wCxlfU6KF0mbXsH/ish5LX6DOE4QOzgmACC3fheAWEHmxzjOG2HOQuOYco7WHmegNvYlXSkzvlwHn9LfUPGT4/Mfd+kajwjvESx8yDy4Ho7zG6c3GoYyvCg60wAlnzAznlCJas+Qirxu8R0Zdd0Kpm5u0mMLrhijkeY75vQfTtS1d+moiG6pubfTWAYwMlmgCHNXvo9KUaJnIOxQzNCuFE/MQmV1BQoAGgfNnK7/nSgrFgQfFviag/+XRRfHggy4yF2ZQGxSEhThlShhhnVyAAAUPSWGcXwv39GSdeNGdhz5KLz+bmfQ1cHjr/Jmb+dwCNQJ0IhbpzkdZ4J+zWqzq3PQRrqBOmsuEYQeTPX31DcMl1NzC3DRHR7cxHvcBCC7r7azLecu3+fc85c1a+q2xyTOukHhUbvjHRsR/pzhBJQ8AhgiYBZptNbxZFFTcRUZc7XHUgqtOJnmtqo3ufWBhv3O5keWHq5LhaUjoiPV8a0ngKALDpUzQdQGtKMSwiYjQ0SCLqNrz+P2TkFRKUpQVrSGXD1HHkmMro2/qQLXqPfIb16AZadI3rNknDNH0+KEqKvQxoEtBgBMGINB5gPdj0dlfw7X+T3YOG5H1IvB+xrpzhtq3ZsEerXsb01MCPrd4XFx995PvW8J77lex+STvNT6qebb9yjj353xpjrV9iDq92T4dqNLA2B4mOb6cPH0q/fGGeBhAiIuSXRzQARAE7EotBCgni5AnGCXLGJyCFksDFIGghEEkkACAXAJrWrtUAkDNveeuyiuu+VLBs3U7evt0EAIQ63kIjgxzQSrkC2enDo8gtewpWCgYAFY6gt6klwMw+9xVWsGh+CTl2j82DjX6g44OuBlWp0tLENXCar9p/33cSTvtzOiN6lNPjxzgtfJC7tt9rd2y+XSM+/EP3YOYum4hYhzsu7D70DPtgG17TO8cd44aJKY5nwBt059twe+P8UMcx+IUiLUwwecCQEERQiuEJpmcxc4DrqyRV1ikn1PiZ0LE9653GPU6eBwaUDanjAEfAjgUzGGAjN29apd9NvVPCigpmZvLlzn7B8WQDdpy0UlAAhFIQiihDsBja+7Qea9r6P8xsMrOAGdgXtRVrwyM0iA1NyUXqwMdaJnqaKdTdUglAEFWq2tpamXQl3sQxknuyg8yhlhfsyFBrAdz8OQVgUazv2EVNz/9aZZi9Hp/PkcIk4RO2zPLGDF/kMPfuuZ+tSOOPmdmTTD1KT3TuiYrhvbBj8XbD9LYyM+KIc9IlpFjChsEChoLbwgsanPwB6XE0gWSCZAFHkU6wxAiwAQA2JU/tmDmZ9sQCoRADQKirXVFPN3nJQIII4jQVR4XWAGtoMJjds14eHoYzOroEwAL3VZlHE+QdzMr3mQP7nmPV3/2uXuY0ALDCrW8f2HqvytEDMtOwhSCHtABJkaC8gGWGmrdTovtwABhbn/ye5+pYx7pw1wEnJ7cMRjC92XUxK8Sb2U15/KCAmcV23m5WVlYq5oFbvPbIFVZfpyLTkEwKBpR7X9gjopZGMDN9HoD5tLHGYY4vjnYd+MFo004d8LDUpEDCA5AJCAvaYqE9WSQzCg8kFw6nAOsMufxExPAW7LdlEDE2pSYj6VQIKBKQElIPd7AxcHRtYvjQP7lCs7/TJgOaSfw5c7NJW0PaGen2ArH1zK7wnoxleRM0rfHJlNVJgRxCIgwMHvAD7Z9z2VXLO9TYcWkkuiCIAa3ASkNpBSQMpAspxvp3IzR0dB2AfKIa7UR2fTsytjMgDQvZmQW+E628drgPEdtGKBZ1K4piovL1SqOe5DuWjVPdZSJick9ZGRUVipm9oYGh9w93d0CKZP7gqwyhEAJEgryCHRoZBsY61ybfu9n0Zb5QPK9c9A7ttqXVuaAA0eXM7E2MdV4W6T4i/ESS9cuq6oC0gyCNKSvcxVBDS4hqtI7v/c9I126fnYirzOwSCCOt40x5CuNhOOfQOndAR3qvcIa7yEOa+TQZAY6QoEAAABLMnBbv3/XryLEXRYYKsQGHNAgOuU1wWRls+zOF8mdGgMwd43JKCrDOqHltT3ZJ1JJB2JBurLZwE2oFa2QIS4SPbFY83FnFPHYJgKg3LZOU9Lxs7RAJCGJ4kdBpFPfFBxuvJapUseGWucy8gnl08fgx+Rs4gZXrkngftdl/uKCwyOw6UO8g2vp55o77lBP56Gh/IwJGRAiyIIWGJIYEQYBgaJs8akCbPOwFhlYxD1xhoKuyt3GznZVTCG96zlGtFZirxPjsjWmbYsoCC0o2oTidiPVy300aBpRScF5Z+xw/bVusB3uXOiMDbEi3lTS9ClF1hXgNryHI6exEtK194zgbkf5ZD2UULIbwhKjv2FOshg58Dxi8zSviaeSEWbBNExd5Us6HR8fJSgyQlYgUMff+A8WObeg7+oLyBnI8jplnA0VuEG3dmyMBJBm7ZGbD4b7/xzx8Q1d3d5CZ053IwKWRzuPwC8iJlX4oOTbC4wMZHgvAIKLH/8k31nSO6jrgpFFUEmsIGGDh/iU7ppZF5TCzC54mov7xOK0UYJ2Z3UknF0aLLzOvPT23EApSuwIunxBzJTQZKkqxlh1ee7DxxwAMeP3aMbzAKd1bICQM0xThng4kRgfOZ45d1Xtw64udW+/epxPth5h73pesH/4GniaxICLlyy55IKNkNtvWEJp3/ImB+PXSa86NxeIQgojYBtgGMUOwgBIOlFSQ2i/DoxECYr90Yo1/6N31MHvCigtK18JML2wFawDXyUVr1zIARC3bsolBhrsr0ympyVprvAwE3OdFeGwUXuCR5LkTnxbiEkOldl+39DsxLUmB2AXWVx0BAB4hRLy7CyM93Vcxc7q70PJ+HY0VHcrKLDVHO17i+MCuiwB6/1iI2aZ0oUwNEnySXQFgDZDwyNHQAAzT+Ec4nT9s234fe3UYWYVzBLw5zxGJvcws3qyGrUnGrmA3/Z9MtP1r+/YH/pAY2vsggJLEaF+BERlEQCh6eWkygtZKZ2VmgR3eDUBbAz2f697yhMowIZkZGgYYEhCAkBJameCcYhY5Of833tQ2pWGdSZ+wtlYAgCcj+zFv/iw4tpPsFupu50wEhwx4pCliHYc52rpvNmBVkOmNweODIjNZ40mC4VbclNInwiP9HJTWxUDiq15rMD2y7ynufOwuRJv3/YB58C3uZvdGaVrJExyj6HEzZwEJjynCXXtpuOkFBZjsySpFQkloEidacikisGDYUiAm0uA1swEkCkY6XkoLdx+Gx59j6EBZBMh+wn3ztbqhocEFJFuVxRLOhFruBKmTNdYtG+Qot3oD4DaIgAaz5jhrDAMX/6UrSXS1rkv0dsEnPXBdNQ39CoDFEx4ZAMGBNxZBqLMtgGQKEBHF0nJKtwRy5nGa6eju/Y/r+OBWlVVaTgl/MSx4oJLNMgAbGoCWJqJswpdRDGE6Rs+Bx1kPN5Fmzb7CcvZmFzzhfmLDG74GTub2jeUz9/7L2J4XPtD+qx9Z9qHtHOD4ImD4FhEe0B6d0EwCTOP6KkPCSVJGLxv+AKAHvhRtO5wlwoMQJIghk9euIaBAUsCBD2n5s8gwZo1Nt+YbU9Ml3JQsA+yfVxULFA1J0y8MrdiBJ8k8NDQ8MBwFv4oh1HIgwx5p/LEnM8eALx2WNsnQ7nRQMCGZIIjgk45ODHZowOrgNN+RgjSTgv1N3LX98RxEOx4G+t7ralr1b8DJy3hp48wWI31B1OfLonQ9wt0HnpRWrIvyF66GZRTAVhICEhIMIg0fSyQsgpNfhuzZCxHu288Dh59hE1GdVr6IlDfzRaLgvcy1kojUwX7X/TFYnpewGCyJNLlOlAcGdMJCeX4+ck0/lK2gwXCEA2IbJBhjcBDXzk0AcKC6mk91bYVpItTb8T67uxNCBEizAMGBwstL14zLWkxuUKr7yGBS5ItHHW88moZI50eT7wszO8/vn3U2WY6fMux+0b3rfik9YyhevQFDTgFitgeKAUCBITFqEVT2LBQt3oCxzu081vg0ZQmFGALkL11JQM7RN1GMdoN69ej/YfDQv/ftftLJEhHT72HyZWYqFRu8Wg+0C0FATBjQpKGT42LoBBLaEHFvDon0nPV2/9GvhBu3IuD1SAJApABywNAQYCSU0jKvSJJMOwQY25L6q04B1hkmWcnHeFreLK2DuWS7ySN/9iKfUKSG2zHWeiBdBtK8/pLFsBwFAQcSNgAFDQIxwySH7NEBgdBwYXpO8Rh50+ARCp5Qh9PTcC9bw+0fc4/bK173CeACYa0kouPCl/V04YJzSRtCBeON6Nn6G/gDBorXXY+oKMWg7ccY+5CwgwjFfbACczF3zWVgPYy+PQ9QutVMCl5klG0gb8a8P1VVVQlg08tZUDxuMTNcTdzlN0yAikVw6ZrVWFJaAjsed59ndzSJCI5tw9EqfDoWAQDKsuaFe3pnJQYG2UMsiDUkA/I1nFtQsso7S1C4s12EunuuYGbSzATM/4I3bWkvcooF0whjcB/adjyO7OJSzLpwE1TmcgxxMfp0MUZQCKNoFcoveBtUuAu9ux6kDD2EiMM6f8G5UsjiI0DWA+Otwt5gdiVdOWFwE0Y63nb44bvtfCNuSLbJYoFgRt6s2Ej/itBAL0xBIpl3kKyzL5EgD6u0PHhLFw/AtoYH972gPdYwS3ZO15MNcU06UFIOT3reZiKKJMGSU4B1ZnWscRHc8ucU35lWuhgJSEWnuRrBClkUwcjRl1iFhpFRvhJWWh7H4W48RK4LSVrBT5YI9bYiHhm50J8/5+IxWwCOJXKMhGG171Xce3wD0PPRN5BluQ9m1u3+WedxzMhjP8XB3dtx/MWH4c8pxtzLPwz/6usRKb0I8dIN8J51PeZccjPAJjq3/BL5Q8/C78S0mbOMHP+CLUDBj6uT7GfiJ8XjlrDtE6WtwMxQWsOnFZZmZ2F+dg6E0qfIU+RqW/q0brH7O2dkLvf0+L1WnCUrMGnwa0iunvg20iNI9XQi0dY5h6TBDVWXSCLqRvrs2/NXXI4Im3aWVyPevhuNmx+DN5iB8o03YdbGD6Lkkvdj9qXvQ9m51yA03I+2bQ8iEG+GRxAiVKDyFl/B8JX8PyKy35T5X13NzBzASMd/9m5/inOsAZmuo3C0DRFMhwgEYQ91CGGNQUKBWEMkg8IIElFtsixZiIz5y35vdR1PmL1HRVDakG62N05WwHBH2REBOezJdJC99L9ew9nvlLMpHFRWB6JKzcy/0sGCzzsQwk/M/PIzQDiQCAobY5EeGmg7jsLl6+EtX04jB7uRJQhCS4AVGA5MssCxMcRHB32+wlIIbxCsGZIdZHiIwvtfYEvm3wDgR0DDG8GyVHJHvo9V00OLL3j3tW1P3upk+GxjqGcv2p/tRtbi9SgqmwcxbyXgWHCsEYy0HMZo83Z41UFYhhcj8UI1/5x3mMiY/dsT4D6hhDIAWHbC1opBgk4UvHJYIcMgzM3KRCQ7C0KfXAzjmOU4DrQ+HSlpcBlWd9/5aqAfPqG1Ils4kiE1IF7raLGANjR5oxGONjcHWTk5yWaoIozeHwYKLvxysLzdM9L0PBf5ohTq3ob2kXYEC5fBl50JMhnhRATh/k5YA60IqhAMM47+SIYq3/AuE2kLDxDl/T6ZXfBGsys3g6G6umist7k40b6fC6GEZoE4CL6MLMCQiA91wdQJCAmMH08QA8yCpTcoOKukDQgG5FBnkRzr1xQQgpQDN0FhQsqTo7Q3K0vq7Lx9AA5XVUFMtxZnU7i2eaVKuiGHOS2v0cgsENpJaJ0UiAWSDVUIYDKQphMINe+FshNWoGz5oPLlQytmoRkaEhoEwQTTDiM83A0mgieYCYsJiggeGJIGu7Qn3H0R89AloBpmrpVvzDxnAZH3z0b+2Tv9c9ZhzFYq37SQGWrE2M4H0Fn/W3Q9fy+6tvwBnc//DokDD6Ig3oSA6UOXU+ikr7reRMa8PaMw7kweEpxYmMsOHGBm9pEhShO2BQHpHq4SgTWQ5Qsi3+NT+cGgFfB4wSqZQMMECQmlNGzlhmG9rPZndYNmZiPS132V3dsH05AE5mSZZYIlBQgCAgKKJDRJtzggMTQRBOPEyacJQToeVcJxSu3Rrk+4iLlDpuEn/cJb+tbcJdce4dzlHInGnCwRQka8E7q5AaGdf8TItj8iuuch+Hp3IJ8G4aUExqJs5yy5lLxzzn0YMv/qJDt/45mHW32BdOjQt+y+ZjNNxzW7UR5QwgcjuwTQCs7oIAxW0MnxYhYwmOBom1VWEfIWrkxEBo4tHO5sYo9pgJINaSnJxMZBS2kNkZbLnoBbpLGiomra1Xib4hdUTURkmUWztiOjmBVrKKEAVhCsQVAgWLDYQACss2O9GGk/djS9ePFvsues1MrWimC7PfnIhIaJABzocD8ABX9WDmzyQEPAVBIeg1gPtxiJ/tZbXF6y6Y1wd5NhGxkHoQo+U7zhFsNbsk6OxfxM0ossshCMd0IO7IcxfBRBexRpHgvakBgK5+jCeecZBSuviAI5H8qirGG3WoXrkDEz1bhMK12YclHUsuBWeiEQSdiWcuaVzEWWx39XeiCwOT8nB9rWWrCAhNv8VGtGQp9m066pYQDU29mSPhIOOXE2tOOYbCovDDupkxFBMsEScGu5K1doVwQITWAiaCjWjqUcoVRnxzHEh/re7n7AAwqoFkR5jxuZC/9z3pWfFVbx+UafkwmSBgKmhQzDQpZwkCYFvCTgaIkhpwjFq24y81dtYmDhh4iCHRgPPn5D2ZWb0AxgsQ4NvCfUekh7pcewyIBgBUeYENkl4EgMOjQGQ7qpT+6hqgAxEGUmp3gJECj0JrobzwsNtBMEhFe7J6HjB0zMLjONMwgZBZRevHQPAFRULOcUYE0uwBIA4AtkbsksLqeIFqdEsCT1GSJICCHHRhE/fngRDPFJb/lyMWJmSE0agqyk1iJgCAkdHgM7NmRmLpTph4QBbQAkSQ53t3N8pP9tzFzkunCv/y427hq2dI7tAjL/vXTNpxv9C95C/fCyBQUtbEjTgTAUSDiIskSPLuS05deLgjU3tQO+K4iyd7ki/mljjNhRyh6PRyMiCCEgtEMF2ekoBO4tTM9AXjAI7SiMO4UsCIo1tPrzt6yr3SSIyOaC/GMZF11shOcsNPsy86hP+FjAgE8paOFAk3brMTNDCZcHC9ZQghAyPBjMyqRo+VxprljtTZu3QAljvEJqNchtnmqgJfIbIP/yWRd8dGdg/kaOwdGcPDzRyZawihkhZHL+We+1Ayve9wAo+wYi6ksebLwJblJ+sq7Z8DnOcC+LeJilSZACcFiAvenwp6XBjgxBJ0Ig4uQpJyBIw4aAFSxEzpylUFY0bbRxt5NDY/BwAswEJjfExV3EDAXB2pNBMj13GMjoct/pwLQDrKmeGOlOPJlfH/NnRS1P0B/kMMMtmuU+yXDjWqDg5xjiQy2exGCnbeTMOSTzFyy1+nbBJ1w6rVlAEoPCI6BwFEZWHmxvGsiyYUsHREwUH3ICPJYF9N4C4N9c0Kx5Q/SspCv3VWb+dsHZznP+YP9Zof1PaY9HCyIb0CaIgQSbeta515Fv9pUvDWPB1TlEo6+m0WjNpJQCEYG164qQslGWlwMDGMsMBu8uyUiv2NXewcQmNGsocLIY12mOCzbVjicQfxoLlzVFNg5eoGKxVbHDezI6778XeY6GBOCAoHx+CF8aooNDEOSyYUsLliWzqPyaTZ2Oz789s7Q8YXjSfkv5pfdNrPXlglaVJqp5ipk/XrS0d1tTez0D1okvRgTYVsIpWrLa8C1Y90uiuR8bZ5hvtG51EsH7mSqJefTw23m4g9IowcyAENKNA0zLhxnMQrhvP6QVghQM5QarQBBjjCVk/gIyc0oRbjmQY460wc9x9ySVxjtFEgS78kcCYOXLJpFRFIZbQBFANZ/iuKcY1hk2Tk7CvZSWccSXk0NQjp4Ysy2SPr4tNGBYDLsfY8f2xmRg3j9kFC6IMvysWbpnhq52wH5tI9I3cESmZYQ9Gdkgh9gRGiw00qSDaH87nEh46Rt9CuMGHO73gCgK6R9iTwEp7WG35IgGKUBqBmtoX+48AjLuSoKV569lEczMHkMIj6AYgIOzJbblpwUBR5MkASTjgtxEZX3ak9vkTx/lzf3ntHnrLspYtmGFp3zhPicYAENrqTyw2ISdlgXf4mUYE+77SjBsrZS/tAyZ6y78St76q95uli5+16lgddIqhKtD9S9QdhRwzGScvj7xwyThKB90PM5cVSWYH/a+Wcf7zEyorNTMnBGPjq0PdbUiCFsA7qmpFhJGMAfk8bEVGoIXFqRwq4e42eQaMZbImLMYIInI0Rc5qEOwhQlFBjSE6woSJfVahq2g80rLyZdTeNT1FmvldAsanfKANV5upqqKhS+zcFswbyE7ymBBgCIDJNyocMluDLWGIFPFmQfbMhA6eLNRvKDXCuYTK5tJEATZcASRduKwYsPzhS8zyIFcOKTJw64oL6RBaqQLzljfCneVvLHuBdEKC8x+bVtnjXW3wSAl3AbthusaCIJgBxgbASDFaw0U5HEqwgwBDcEaXkNSbiAIAAMeIFCWkw3SjusykukmvfBJZ/uVFmt9fb2x/WMfM4mofaxvaFfQE4SRIK1JwNYMnZYDKsiHgoBXG3AEoBTDcQQQGVO1mzZJrq/31da+kvtWkWSg1hpJDthx+NRsKyIhouExCGleRDXf1ETXJN5UbdUdqezQYJeXYoPjVB+SAUuZ8GQVADBJhcdgkgFFHteZFYwoCCKzEOnFcxHvbobuaSO/cO+3TjIsAgEkoIQHTMwwTWH7c0ZEMP+b0+1kcDoxLKCigmtqSAv/rLs8WQsowT4BBpSQAEkguRsRC4A9CIDI6m8Ghttu9pWWz41nlcKCIIKAIAeKGMQOVHzQADxkpOXDlgRDCQgNKBIw4iOIdbeoU06V30hTTmw4TtEeSIoCSgMswcRQIJBKwBntABBJuLtqw6uzgGTsFbMGWAFsc4bHh7z07EG4KTGiJDsLHmIXGCEgyB1LrfkvbiIbN250QsXFzMzC4/d7AQmpJRzhwGEb0pMGMzMd0BqG44rw7ACG9AL+NFlZV6cAOK9eqlomYCmAEyBO5j4Swd18GNBxaKWBM1fqKsjhYQ/ZYVaQxEpAagKbQZA/KwwkBjkWBhOxIgMGKwgCIvDCP2cZEAhi6Nh2mHYMgiUMrdy9iAhMbvFDhzxQIO3LyhZRmbaNKOdZrqoSr6BdpgDrjLMsIZLhDeYOyzAPi4w8YbPSBD4lyfnEMkVAhdG5f4sSTgTZ5csxJrPBisCKYGgNDys4oVEANvvSMllJE0rocfdFxEdH2CS9kpnPdTv31L7RJXalHR4ynFhoQpG9cS3KLTQcGmyHM9rntsh6DQUICQArDWgGacBO2JyTno5gILiXiBwAVJKThwyvz41Tc2kd/hong4i0MASzQXDAUGBYmiH8fhjBdFgALO2AHVcq14Zg+Iz4XyFhkuMkXNCl8etyDxCklNBKQTnWmdhF3XUVb7k4TTqZ2rEVhBvR5jCQkAZ8WdmMWFRzYgxC2pCIwYACHED78pE2bzlUeBDRvmPwiBiYnT8DXsFuzTILBpQvmzNK5wWZWUzo0ZECrEmoYgFokEQUMdJzfuIrKWcLpIUb+fvnuyszgkJBDbbJeE8LgqXzoDLLOAE33grQMISGHRoAHJv8uQUUJwGWcHUjbZO0w8rPUQ+srhXjJ0Kn15/cUiJ/e5WHuqSLN3aJVJECjg1qQxr0st5+TPAaQoQGm2A7o+90u1qfiFF7ZQQkwYaUbnkaIQDNyA0EkR8MjB/EbPNB7CnLzRVK2VoLBmsHkgDDNF/7qY7XA/Ka0BLQpJFgDREIwkzPgmMYbmkbDRbSMMYiEQsy5yUAqG54LYG5Dvj/t/fecXJc15Xwufe9qo7Tk2cwyJHIJEGChJhEgFSWKFGSAduSV5bt9Xptef3ZXn9r6/NaAPzJXsthd215JUtrWZJXWlvAKpGKJCUMc0IgBYAgch7MYHLoWPXe3T+quqdnMJgZgCAJgnV/v2ITPd1d6b1T99537znWKy8FBBAWeoAiAoGFEZ9EDF3ZIScsskPLjot1OwQPDG+k/x2F3tNwVeChEgHGithkCk6mbrg4NJzxR/qgWYglWKUesXE4bcvFbZwj/adfhjt4GjH4Fz57IeDwvD04RJmZ5NbO+GwQDm6JAOsqjwsBALEZs3WiZSZ5tsyWeSFghW1xUF4WXacPg9MZNM9fTFmx8BwFqwGrrE3FgGJ/z/PQ7rPpxiYUTckGjAaCBAmyfedQyvYuvZhHM6oTRz4Rmc2bN18Ge+nGsIaqsM7mB8m1BXuh5ClBsZAUe4xCLgH4N4iA0D6psALFHNdRYHA4CDzPk+ZMHTKu0x4efyGVTG5rqa1HqViwBga+9cGK4Gg93VsCJ+bCMsETA2HAKoKbTiNW1wiOx2GsCQATBI47wCUqu4g1CCgCg37IcskEESBkYXzP0Cj3zCsEqm1l9ghLtMEPSQsveFCFD4xWY/Lrc73nhBkq0AYi+MaIU18HJ50+Uuwd6HOlBGVISBRKpCWfbkRq3tI+GD6e6ziBjB0RDQUh54L1HRYDEYjoOCNR1wt31g9e7YWgCLCuUI4neGn9xrBNdVKqWbHviyUDS8GyL1U2A0sGMSbhjkOwA52D7qwlL1OmSYzxpKjSYNKShofsYO8JNxX7u0x9E8TA+BKskimyQGEY3sjg0glXiIJXR6T7PpFznxMZ/NjWrVttucF5OgymIY+RFRmoN/kz7x/qOQSlFYswpExzIBw8ZUkD7GCw+xCAM79JBNmy/kIPhYgkaITGsNZ8pKYmBQGJJQJbg9lNdagDBsqfb1Q41lKXhs0XwIbBlqFJQ6sAADZPx8NyknDYgVUEzS5YxaFqaoXjMWuSLkQISmmIUoi58UpGf3o+goVYAbEGE8NKEkWjEQRPDomXB6GUEbE11ffmMjwqqtS0EUNEbhKv4y/E7/jNKm+axs2pZXEp1PvZQSusiG0JRD6ELRuJARy7pWj6m6kkUEoTg2AtEWpbkZiztCF39vACPnsQSRWjAOx8VHp2As1zeKyhxBOVrgPXt50lVkOVxagIsK7iPFZ4g4jorJtpO02pFoIVCRqbpQqsyoDlwyGi2FAXBk68nHRblnYk564i8ZmUBJSPxZFBeIX8aiRa3pb1GMYoBRAMBKwVeyNDKA0MLQk07sZKg4kI5zt2/2B432MP9Dz93d/MH370q2Zw78MiQ3cRbTJVAq+T3ptATELWKDe3ZqTnsHUdcLA8EBZ7BvpYsMRIiMfZM7thi/13ikjLVtpqJypqfWnlSiKigtZ8JJmMo+T5YgRQ1qAxlUCyiv64FrAttWlhz0JbDTKMVCyOuJ7axVofulhKu9DKgSUCiQY4hlRLK6GujpGIw5aHoGK4seSl3/twQcAHw9d1oNoZyLOCsKZiYQSJuDMHwMKq1N2lgpUqi16I9PyqP7Tv+XM/+9bOrl0/+kPv+M7PFXp2f37i3x6ZI8N9YFsKWHBhQDAoiUEsUQuAEqXhLq1M0P1qmZFHQhrmrwY7qZ7+E/uQ8oZA5MAnC5A3ftDDZw1jjI01tiHe0PK8WEOvTlN+BFivQiprhxYRStfWP5dqnYUctCULsIxX2wu43wkWZAtWBs44sFlHty07gXSrxE1eiCyP5POImewyIPYreU7BCJgDuIIFkZfPAn5hDoD6qtaXoPYlf/IXbef+t/U+/c0S7X/I7370q6bv2e1vyx97eodI12+LSLrsbU2RFwdg5o90dvpeMW+JbaDMzAxmBWaGz0FRZwZZMr2nZLj7dApAW5ACW3nBBP2tjRsJAJTrPlGXSkHECMEgTqQTrADgyfJnXeDphFDJYdJGPBHrIZNIIqVjQ9O9L07chTgKJqjfkkRdHXzWxyBqZ11LG3wiaxDwP3Gy5tLve3ilisSgxtloWPEWFFQShoKWFd8zlxxmVj94wq6DmWJOPTi8r/1Lve1fX+vt/A6w/yf+2fZveKrn6L+H3/nekPtfVe6b33+LnxuEIohYAyGGAcNDDKq2HjAjkN5ugIqAFeTFEdO8iBIzr8uXBruSfu9pch0WW0ls0AQ5LEJBHCRb58LJNPaHghqIAOuNkccK+sNqGn9C9TMkz3Ei8ISrWkSBRl5S+WS6T2Dk5IHm9Kylh2nWChrxSkJC0CDkzh0W+OcN1bTAIugBswIIFJHJm5gqpYCRleVr2d4eUNGOnDtxt3/uZWnhEa7jom5xcsqe2mPOPrGdR/a1fxbDB54QGVoR5jrUReOdIDB7NO/FtUnP5SHVjAIclMhFiRwU4UJYwYeDPr/W6IYlNJL1D2vtvigihI2bLpq4TrkJP+26IBYY49v6VApJ1z0I4Cg2Vzwz05rO2JhiBFhmpT6dRgx4DAC2bNky5fjhRExU3A2q5H3f1DQ3w1h8F7FZ/29921z4zAIF+ARQIiWXh1eEktUwyTZQ/RL4qgaw5fVUuVzPSgcg1PnvMLj7ucHdP3pf9/MPWLdrv22hEWpETrdQloodh2yp7+w9wbfaqVxSYvMjRS/bD1cRVFj/YoQhTgZuQyOQG4bT3wOlfFhieCpOaJ437NS2ni51HIk7w2fFIY+EORivcsHxARbi6ZQq6No8MOMrY8dNBFhXu5UneLsfSw0hkVQIIsIJwojA84qxT3akR2SwaxmrxG35pnnFfLKG2bBoEGS4i5AfUYnGmQAzyFY8LGgSmPwwlfIDs8o/294OKyIxvzD8Fm+kn0CKC0jBIo6MVqpFhmnw+R+avp0/vAFDJ54RKa4hIiP79rkThLnlJ/bJxpnLvrDqvX/IiXl32Lx1UUAcbqYJnGoCxKIkjiSv/yDm3fv7aJ57w58a4wHYPql0VX0yRrWpBACBtT4yiSTamppBREVs3VrOdZ1vqKl9ua42A8/3LIsgFYtBAe70lwmVSzEHfugrSMxForGhH8BJnayFaEWkEISMyZRTHpPTy2Gxq7UCM4Gh4SSaoeMzwCoNLjfmiVwqUJHITidoARp4G3LnvnDmie/MGnnhp/5MGuEUGfah4UHDiqXc8CD7nrcWwdJmBSz8kX4HxSw0U7AoQBz0Cuok3NpaFIcG4GRHoJSBZ1lUIoX62fO6URwckK7DKmFGRMOE7WU0ofttrUCnMoRUXR7A8Ws94X6tAVY5qZp1U81n4zUt8MWIkIyj5iUEJQ8WvijUwLfq3AEpdRx9tG72kk/WzFyKkle0Cj5MoYDC8ABStTWwsXqUbCIIJlmDWYnrD8PkB24hANi/n0MmhHpSzmI/lwdbJo8JRjQAjRgJGnVRycld/rnHv1HjdTz9TZGRm2jVqlIg4DoRCG+x7C7+PaD1XxoW3UYeHANjwa0roBrmAEUPnrhIzlilwIs+Eksu/tcglJm8cDANqJSbCPMnhFl1dahLpT8HANu2bWNs2QIAqqW25tzs+kYYYojrUkIp1FXEwqYxOeLJp1WqDmQZvghsqha16eQeAKfzhk5KTQ3HPLGcjEFcdQ7ACADaMo5+eay1lwPOE77EQJIgpiSUWw9wLTQlYCTUqnQS0x7nwfghEK31RE7+Ue54+zdOf+/LfqLriGnQRpMVWAQV/0Y5ldYYAQfXestKAm0wIlJvffNzI3398FVcGcSgYAN1p/pm6EQL8r1dYPQB0PCMR8W6RUjNWJYePnvw5v6z+5EA2DcMggEoeFAGXP4UVCsTwRjPJGYtl0Sm9X8CKIjs0Ndywv2aAqzwRjERldxU/fO1rXNRsmRlgjkVKMQEaiNMzKXuExg+/dLaZGblM7Z20dCwk2YFT5xSFiNdp6ASLrhxDkqW4MCAIWClKdvXDS8/fIMAwMrtlWQ1x102RGAYMPsgWFgJXECCjyQbrXpOme7dP1yQPbrjRyKdHwiZCLg6eR+c00xFRHnA3a5SDSTkBl5jTRskVgffAKJiRKQBJJ6Zij2inOFIAINJ7QhZEItgQUsLFjjObgDYuHEjtgTXsthSW/PYwtaZYn1jYvG4KuTznRp4eMrwo7yjWKYr1dACYRclYqjaekG6toaIfKXU4zpTC+tZ363NwIknjxFR/+bNFbmwi1i5jKR2p2c1wHECOdCxJKBc0bE4SmJtIlULT+QEgCNlr3Wq5DpwKi7mzPeG9j/3X7qf+VFDMtupUspXEIElDUsctDLBgsmCiaDYiQNAe/v+SkuOlx1IoJCVwB8XaAZKpBFrmysgB9nzZ+CqApQlFLgG6SVrYCF1Q8f3q7iXDQi/SYNlVImbKkodwRApCbOtaSEk5/8kOLf11zRYXXMeVkV5Jtn0gEk3SE4cIlIXXSAiWAgxKT8vuu9wa6ln/3+sWbJ2n56zkvK+lQyK8M8eAqxFfO5SeOwAsNC2BBZhr5CFjPQuEJEU0VYrYclALJM+rhoaUFAQRQbMNBqeSNCumoBVya6XbN8z32wuHNv5HZG+j4QyUDJ2+b0jLAKtebmY9TztpJUvcXHjdaBEPUqIg50koN0sUKBgZXHq0LkOeDYmlhLWcg0RtSST2QRwfrzn1ADk5jU3UsL4qGFCbTxuAOSnvhVlUEkcL2ptS06cTSytPOV6qJ25CwBqZs5UfiKFERBUMoNEOpMDEbas3DbNnBMlY6kMfLgwyoVOpgEkiWJJ+HCh3VoQx0oht/kkntXmILk+MNAAOH+MU8+8d+DJH5iW4R5JUJY8FMLxM4oHSiyMEeh0PXQ8thcA5s9fH3rJ599Vo/1GZHtNkkqkYeAJw4/VS9PCVeSPdMPrPgXXTWHYB2TGKqTnzcFI90G3eOogGmzINHIxBzZQMxITy7A46QKg974Z8lfXIGCVlWfqduViteI7aSVCQkQguuhohdKaix2HMPTyYx/mVM3NmZXrMJhu4yI0TG8H8uc7kJm7DKZ+IfKcADNBkxDyw6DC4GwA84KQ4D5FRFk31Xgy1jLP5q0juirxLyKwIoB4UHYYNeRxptBnTz7xTTuw7+GvS+nkT0T667B9O8to4rvsPfZB3JJwkgwnoBINoFgzihK3yUwjGHyYKHFsKk+iahac0cY/G7cGGSaalantq86DbNmyxQJAHPhandbdtYCTZiCm1H4AsnnzFOKc+ytcTIeME8v7sSQjVUuUTJ0H0AUAqdYZp6WmTgYNyMZTYMf5O8h0eBHL9znRI+TmDcUJbh3IqTdAvCeZmYmSjVkVr4ejE3vLMlsXT65vtSK9K5Hqf3Hg+R/98fGHt/ktOqvilCdtDdgGXQ5S4VBnCDGKKsk21WJ1ffM/AIDn5QUAbG6wbbjrhMSlAIIFWCFrY4jPWUVUN+t87uQhOIUhdEsGQ3UL0XrLXUAxi+GfPYE6fwAiXmVfo1v1c1dgfN+mmufAran/BhF1yrZrk53hGgcslL2TnmRTy5lEfROMMZNWCxKAojiIK4viS4/I+X1PxmIz5qPlLe/EiFMLm8/h/Mlj0DWNcBfcKMNUA2EHSizYz1k70gP4XW1hwibYldv6dzUzFrJVKWJxKklTEQkah8UDuIAixaFVkltlhHuf/7bxzjx3D0r9/4s2bTL7N67UQdV0pZ6q21H6xUQyAyva6nit6ES9sSoBYUdUPBW7hNAZjlID6USsj41HLZmMndXcvBuA2bwjyINs3bJFIEKO4v4Fs9p6G5MpJJmRSMZPEJHB+vWTjh3autVu3gwG0JeuqT0Qq60TTqQklq7ZTUSDABCfPff5hjlzKFsycNO1kmqbE/b8TIlY5Yl50Ag62U1QQ/NcxJzkl4H6jzXOXCIlE/Pj6QZRjnsqbAjnCQYLh6F4AiPdXxre/cPZuT0/8GYq0qI85FwO5OKsU30BA8Agtk5NE3TtjGNA84sAcPbsswYACtmRW0tDPeTAkG8JBR820diG5IwFj8CXL3P3SSiv4Odr52Pmhp8zTnMTunY9heSJl5HWHgrOlDcRxlhJNLQiWdd0KrhkGwlvArumACsYmNuZiLJusv6v3db5kmNXWFkIA8VQpj5QOqZQncTAsSUoa1CrDQ3sfgSDL+1BZvZNaL7rQ/AyDSgcPy7FvvNoueFm8mtbMAIXICBuPKuyvSgMnP1EkAveHoJL6uFSYsZj1LyAPN/aQN414I2H+GAxgLhhm1AJMfHQSj6fefQ73vCxp98n/vE/XrVqUylUs+Gy18SJGsrrmO+puM9uK9U0LlDDpsZLNlxHcOpOlSfhVNdpm4jyjKFZjc0H4kXfLmxu5bltMx4jIrt+/fryxZQdgPKN0JzW5v+1oqGG3HzBLJu/qL46RTWZbVm5jYjIpBrnHs/XNtFgOkaZWTOPjCa4a3ZL/YyeDp0kNWMGIVkfyIdt3z7tNchYuqUmzw2mlJpjOVnvAalHSmgo5WKtijKzCTo5P0yqyViw2ukQkS1IYSkKh54Z3PW9dcM/e9TUuuRAihBrAUsQIZD4gARisK71QSoGzxibmruK0rOX/SMRGdm501m/YasRkYw/0LHc7+tA0UmxAwsUCzRSvxypJWubB48/9/FzZ0/Da12h593zfiSb5vT27HxKRg7uRlzlIeJBgYJ6u6oNDJSUC8sKLAYjKgGeuRBIJpN4Exlfs2fmzHs607aQiipBBAUtAFm6gL2KBNCwUMRwmNFEOZx/7hEMHz6AxIIbMWfDL8CpaaTTe5/1oVLnGhZdLyM2LsZYxEnUcFcHcgNdd4tILW3Y6mPXfYqIvGTrnL9tXLSSRoyyBAONEpR4IDFha41GsN7jB2EGLNUp6/Q9/7gMvvj0p6Vw/CtAUGAKfDR45nLtgy2Lb9dLb31fDFT7F56f+uLqt/5izKaXdgHzfm+6rScbQ3Bfs3jZto3r7uAlqcwLs4B/3rx5M6+vKrJcDxiBYCHw+Vtmz+l91+rr1bKG+h0A0N09jQTvxo1CRHAXr/hMYsXqkrt4tVe/6rYvBRHjdoeIjtUvWvpPazZ9xLEz2vYCeKJMfjfVgyksui1xqvXLi298t8q0Xc/g2p1E5OlY0+cX3fhBh9KLe4HGPw2vi4xNsK/1RKQ5lj/6f4b2/fT67OFn/XrtK7YGwhKI64aUtQIbPuQMNIqwxhMvWa+8+rndSC36Yvm6B89C/+aYPzzHjPRYl5msL8gnG6Rm4WoBcMO5EydaCzWzTPMd93WqutZS9uDzLdn9T1GDyoPYC/ZjJy5jYBA4VFiVWAMj3WLBNQ9Me8X2GrBrsIy/0iZz1sTqj7q1Mxd6g0etY0vsEKDAsOEAHI0vKBwMPhKcR6P46Hnu/9hUw0fZabvhn2fenJ5XzJ67+/SJ0z+Zs+im+3MnDqXznT9DHXsk+SE/URxqAM5/CMCXEY+X+8r2cNO8rFc/J1EaOSqOLZESgQngMVT1GV0MMGwQNyWk/SHq2fMTP5OhX6bFkhXJ/SVR8mTADDDj7xN1q8jRahWQ/As3PntQpO8pPXz+WSJ6OUgeT03XHFZvExF988TgyPuoRHuIqCd8T6qBYfPmzbx169b+E8XiO0wut6CZ6JvTpRoOa8mIiHblzh3/5QTpl4jopfC9Unid/mp5c8PJEuHx8D2maSSPq8o2/pMUjj/tG+sT1T8Yhnm/J/1Hnyxp5yBRem81a2lYEOqLnP81W3z5j3uf+tYC7/gev1EbrXwDS0G5AigUdhWBhC3iCj7AFlkvb5Kr79XJ2Us/H0iQ7dC4ORxShbML/d6zSMCzcau4s+RKbM3dnJy9AKdeeNqC63jFvesPqFTzg/ljT/zBwLMP2mYaYmXyYOvDsjsh8rAAWgQsQN4o07BopWKdeYQo81iYvzJvBsC6JuNe2bFD04YNvj906De9Q09/buSFH/h1qqgNx4NBIX4lp1S+DCRlYVUAzCiJYDg12zbdsbHbmXXbpwsDx1uOnu76NytXL3+gePrA75x9+Eu2jfq5YJTh+beo2lvfvxeZlTcBMAHdzQZfSme+aDr2/frJh/7Jb3E9HTMlWFHw2QmaWavMEKAt4Fqg6CRw3ojXcP09Tmbl3eeQmHkPUebl8XTB1QA1MZXw5BaCUfn7Fy0lqP7bZJ+bJLFYDRgX/T5dhpsw0bGNe2903zt3OrR2rSfS8Slkz2/tevxByOkXbKPjs/bzMHDg84WsCCSAJQeAByslO5hZQMmb7z9at/DtN27ZsiUPbMGWLRAAutD5/M7sU/98fbzvpPWNQ4WW5ZRZ/5EXoLQ++/K+pQuWrITKJKR7/3Ps7X9C1+TOIs6lgG1UggLaUXXCasAKasCYSAZsDFj17nzzuo/cAqID2LaNadOmNwVgXZsh4fr1RkRI1Sz5fj6WGfJiSWWYxJDA5wnc7bJcEilYcmCFQNpFLNvD3U9+s7Vw5rHPxuvacosWzn1q795zW2LNc/9368pbaMg3fsIBlfo6MdR7thaAISLB9u4g+e/Ub1UtC3rcWct0v68stAPFDDXBc0JbhmHCUMzCQxGtDGdk98Ne9zPfbfPOH/qmiCwKFafj5b7JICG/Q18OWAHA1q1bbcjZNSkIlZu1d+y4vMJEIrKybZsKj1PGA86OHTu0bN58WRwwZaHY0Tqq4L0dO0avS4VtYe1aT2TwPtvXsfXE979mEydesI1KMXzAwoHPDJ95whw/iQFYYVgc03Lj3VQ3b/lfEVF2y5b1vGVlWUrNW4d8//X5gS6rnBiKbkZS81f1JOpXfIAhhYWrb9mratIvDx1+1i3t+p5uHjoFVgY+MQxpGNIVb2q8WQaMEpTEWLexCVTb8CQRvQTZTG8WsLpmASsAje1MRKcSzXN+yG1LkDPWalMEDFccy0pCkwiWgSASMSAIjLFwyUd85Kx0Pv5dwbmd/yWewF3XX399P+Ktf5JadAsVky1chFChMGhpsG8GMHynbN7M4SIXEaXOwsn8/Mzb3mv91CzJl5RYKHgAhBREhSIMYsAwUCJwDcO1ArJFpF1yCkeftX3Pf3uF6X7meZGBtxNtKADrzejk3OC/Eg7vkLNLpgM6Gybgf5r2fjZtMhMdZ5lSmbZufaXnMGbSbtgQXJdgEWI7B32b537bnN/zwMmH/snPDJ2ghCMs1oOUNQCEoUMutYDBJxgrBIYmi2x+pNS06m5Ht67eDjX7y0Fl+QYfzSGBY+7k+/3zRyWm2A4aZTNLb+Lk/NVfIaJTsczMj3FM2oZ2Pbis/6kfSIPNgrUJwbDMGiNhJTtChaJgC4Q/AoWcYUMSn7OSmuYv3xuE1OsZbyK7dk92Y1CrE2+9+c9r5t9IQ5wmSwwl3oWBR1lbIaRQBgQcso8mtKV0qY+O/Ph/+96JfXPEP/MposQx1M7+xtzbP8RDkrRJFGxs6JRbPPvyR2nrVtve3kzBZNnpkNP2U66f958WvOejatDN+AVhicHAkRJca6BC9RMpLwDYYOAGxyBoiDHbriPm1JPfqS917H5ApO+XA68i8CAQ2WThog6KcTcZ8c78uTn9s88ee3ibSed7VVoZsjI2KUKhtx1w1QrY+lAw0CwY9GAwd52rl7z1RWSW/39E5AHrA5DtDjzq7uOH7sudfoliKIlunq9Ny7KHuX7lH4pIDLmuvxl68aG2/n2PqibkSIsPH1QpeaHK2LswLA67MGGExU82sW5dmkN83heCI15vI8C6Nrys8OmKvcm2635Uv/R2HvAdw9M8Y4JAUcATlUYOLRhSHe3ftiMHnt4q0vXp050zf8VmFv11esEtyoFg5PR+6w93/aKIrOzu7paA8G2tF4QqM/4GmXmfnnPPJmfYSRsfJAQfytqgKBGMMpWojAkTDbTvoU55qqb/qO3a8TUXXbu/Iub01rJn9WoIuV4jYFWusWoUOfMPcmLXJzsf/lfT6vWoWnikjLkgT1S9CENiocgASmHQE5/alquaG9/3DBrX3kFERyrh5o4dmjZtMiic+XU9cm6ZDJ33PQMtLdcVU4vv+k0issgd/R/m+HPvHtz5I9OicuxKLmyhp2mlkYkAYYUBE7Ozb3k3q+b5m4noEHB5qYA3sulr/QTDHMcvxeetOTh4+nB9YeSMODBEAXNk9efGfE9ZvzKU2PpIkiUtlrqefsAkEs4fz5m1+t2Iz/u0M+f67GDn0STnB4x7/kjGq9+1ZdOmTRvLfN/Bitw2RdT6J+KfHpl1r/6L4z/5V2m0hLgf0NyWn6EXHLstLwj4SDNxrNArZ3/0NZNefvcnJXdkDRKz/4AofiggbWu301khvOaBaluFxtiI9P4Ccge3Du9/4rqhfY/7DTSitSlWHhAyIU1WmXlKYHQMA55reOZiXXv924+5s259DxFlQ80/E+bNfJGuD9meI/9t8Oguo9iV+OzV5M5a/EUgflJKxx7pfOYH98qxp02zY5SyPoQUDJwgHUBmUmGPMlHjoCcmPm8124YlX1HxuX8dNjr7b7b7y9c4WNnwxva6zXO/0HbjnTxQggEpyBhv5kKwUBI0rVpSsKwDShkUMUvlVMfD3yj5J3ffhFLHf0zPu25H/Q3rKavreejESzZ77tD7Rfo/TBs2+KPtNRut7NzpkJ7zGcxc8dWmO9/n9ZqEX+RUQG9cVeszfvJY0jAUgxUFl0HNdkTl9rc7Pbt+fJ/NnXhBpO/fBN7WVvsaqPdczR4ViQTeDm3aZETyb0Ou4186dmy7rrDnEdPIOQ14METwmeERwbKdIACTIJcEwrAHI43zVHr53S+7c+9+e1DCUM2EsUVEJIbBrj/PHn4qaYY6MUB1XHPjO5GYffujfs8Lfy0nnru3ePQpvw5ZpayFTy5KFINHAQsriz+leyUCFHWKGlbdTty04jPBH9a/KR9O9CYYyIH4M7KtyJ480fXkAzF94gUbi/tM4sHxYyAhWDW5HFRQ2slwxIOvHHSbpOVFa2XGuneWtBtLdDzzU+T2PwaVaZIF9/0qITFrHVHdc+FTOGxgDssdZPD9hSOPfffc49/xm9GvmSSYPOKDLYcJ2EAoszpMFBKAAWUdDPkx32+YpRPXrSvVrb7jW0Drp4jocHVl/Jss/AvLJkbeAQz+Uc+Lj74lu+8JN1kcphqUGCgEdNkyShJGACSkbkGZvgXBgkjJFk2pYb6quen+zvi8e24hojPlexnus3xf1+LsjucP/fh/GqMcbr31A9Sw/HZ4fZ25/j0PJeX0HhNnqJifhzY+rAoYH8pph7DvYmzOisJ7LQTDcYwUxDTefb9yl9z9PfAT9wP75c3qTV/z+Y9wIBNRuhPx5j9sXfeuUj7TZH1fS8IwQD48Nb17Lwg8M21KaFAltsd2qfPPfD9hcnnMXLsByRW3obt/0AweednAFj4afKudyqEpsN7Ito2KqPaB+IIbti+49326RxyfoRDzBI5RUOW+wwqXiFQlZENBU/FR6/jaGT4rfXt+7A7t/P4veOd37RTpuy9kfLAXl6C61ryqQB1aROpF+n+1dO5n3x186psbcnseStSWulWaSwzxK/VNleR61T0NqsgNlHhQ8FEwRrKZharhlg+OxOet/K0ArHY6VWAVaPNIdw2Khz5z/Mh+O6iaeObtH6KGpTfAO38c5599IOmdfEFSJEpZA1EM66hA1qwqwT6RzyABgRFi4qFQ8kxq+Z3KnXHDV8BtHwgISbYI3qSm3wwnWUmO6pa/FTl/uGXd27/fu+P7JmMGmByPRBmQGW1QniwRH0h9GcQlh1lUQP+RnTjpxTD79ndi5m33QrsJ7u0+z8WTx1cAwPbt3TI2n7ZZgkT5nI9jruGWdQMfHnjix36zZk1iYcUHcSAsWqm2HpNdIQj5YMkiTZqSUpDhF75vBk7sy9Quv+sB8Y8/BdX2b4niB2TbNoWNG+212MVf5VUZEVmK3IEf5s4eWnDu+UeQyZ4xbcpjEgokSIhAFSZqG3iulfvsgMSDEg+WGCVWthirMw1r3tGlZm94DxHtDb2pahWIkOu950Mme/6ejp4+rLrr/mztwpWe33+m7sxT35dkzz40KEvGdwG2EAI8xWAzcZ1VNVyVIdW3YlTDLKi5a55F7fJPgAI2yjcDK8ObNiQcMxTCSmczdOC/jux/4vfy+9pNvespwK8kPq21k16uMvkfS6AsbXUMXTYOO2sZZq67F7quxfQdO3O6J29rr1t593VE1BtQklB1L1vIbAmRwsEdxZefWt/zzI/8uphoggWLh0DwQk+wfwHCymjArWjwZcWRfk5L45KbOLnghkGnbemXidp+L9zfNZWgrQrH0sC5P8ueOvDx3IGnM9lTL5t6XeAEisTWAsLwFWBBUDaoo7dEYKLKg0ngBnkkNsjrGLqN4y358CccJOZ8lZy5HxfZ5xKtKk20/4Hew5uGe059pb6+pphqnp3JnTokHbseUsn+w2jkQuCPkxNkKCXguCqHnZOeHwGGHPR52p/ztl/SmL/u54iavnmt3ccoJJzKHnzQyObNzDXLPhlffENnadY8zgtb9kPa2SmWmTmsmTLkwCcXRZVAEUAb9SLd8bycfeJBGek8l29YeOOjM+Yv+ugXv/gbg7J5MwFQ1TVTAXhtCzivYq2/Flt++6nEsut1j+8ZT+uAP54uzJ+XK/ItAoknjzR8jkNII80+zcAIF1560px54lu1OLP3d2Xg4GdEpKY8yC9Xl++qCgE3h2R7krvNDO57Mrv3kd/p3fG1jHP6RTtL51XSFsiIQoGT8MPktiEOaLFlwh8FS0Bj3efHTPOatzmoWfRP0LFPB5z6K73xx1AeJAeP9P1k9nX3vDXVvOChYudxPvf0tyjVfwgNVIARRpFc+PBhxYY1doSpy/kJWgQlz7Pu3Js0mq57Bmh8JBw/Bm9yozfbCY8+nXt/0e/c97/PPPRlv9FmNUHBsTYoMyBvTM5jsssmYeLWMqMoFiNOszSvfScl5q7+FuLLPkFEndX7BmDH97mJZGdh5Eh757PfX0wnXzS1ylclKLhSCilyR/dVXtdiViE1U1lZSmCtBREjx5CCp01mwVodu+62E87sG/+QKLUNEFxuG8/Vct8AgvjnPpXreOlT2Z89rGzHQT/hOMqRUij3PrpIUulNFFvV1VB2pYNXnxgOHAzkHa/2rg84setu+QrFF/7KRGBZDgWDIcAQa+4o5V/8x+F9zyzz9z0vadtHiqUqPza9CUbCEApa8kkUjMDm69qk5pZNnbG5b72OiHKX08MZAdY1A1pBS4XkDv84f+iJd/TtfNhv1CWt/KCUwSgb8CBN57cIYU1PsILHJY28SVln6c1cmDGvL7NoybGYbnsIiP8jUeJ4GagASFgjFrIHdN+Dkc4fnX3on53EwHFJKo9IJlh0D1eYuFw3JlxxlMvhrM8WIAdZ37GlzBxuu+k2OAtXPA4s+lDIyvCGCi3Kqssi0oDswW/mj+1Zf+aFx5Dxe20N+yw28H4vJhIUhuQgHm2vJhCEABZCj3VsYtntXLfmvUeRWLwOaB8MZeMCGbbt21Hu1xORWmDgXn+k8/dK547dOXhoJ2z3EaS5gJgpAXJhTd9UU1CgwfAgYgHS6PVcf+YHf0Ojccmfk5r9x1Eo+KYHLOHgUdt9E7K9T5z56dfjqZ4DUgMhsh6KioMOMrn4BBj1rsKLSOV/GJAoFIxjC8l6VjNmoeG6W2EzrSNOZubngdbPEdGJcm4J1ewO0vf+4vGd/6vnuW+n6wrnSAlIwGPonS+YCxMAloQ9kcwKOetI1rKpu+l2XbPsnfuRWPIhIjpUZrR443jEQ3f5XS//lTnxzLrevY/7NVqUg1Igw0oMmqJLiajMyBE0ElsikGKUSmyzbUu4df3G/Sqx4INEtYdHS2FGPSoRmQt0/ZY3cPZjputk28CpvfBOHZMmrwA3VqQ8F6FMoKjDzFV0yjTZuQXlMqzhiAdhhf4imcyqDSp50wf+BfHZ/xZAsdorjwDrTWrbtm1TmzZtMiID78wfe+bbnU9sjzWYYUpKnjwVTIApASskbuJgQQ/KAnnHwrKPhA+QjUnJODJMjjW19br5+nVA69JcrH7eT4DWXyKiodFQcb8iWlUS6fz14sEnv9D59HdsE+UC6KTR8IbGpzEmACwWAOwHldykIeKiv2T9+OI1uuGmd3SibvHHiOoevtqf3GVQFen6Awye+qvzj30LpvOIqXOMUsYfrVcKQ6nJwAphwhsIWDG8sOO4RzX7897+MaNaVt5PVPcjEXFC7zfM+w38POzQLxW6Tm+QnmOpwYM7QX1dxlElShBx3BhY8uGzwIoKKtMvCbAAoxiuGORM3PizVqu6G+593Jl5+1tFgi7XCKwiwAIA7Nu3zV21alNJsof+cvjlp/6g//kfmhmxovbDoj0lF8qDjwcsoaCFhiXYLBEsGxD7sKIAxKCtQU6M9Fs2fqpNz77xblDr4ufjjYu/CNR9PZDxAmTfNhcrN1pkXzrUv+ehBf7Bp2zaEZaApCsMe6YDWMExWLKAKCiroQXoR9G3s5bpphvfP6Rm3HQbUfylCuPAVZZcDye6iAzd3X/wyW8W9/6gPjVw3Go3rq0vUCIwTBAyYLFhMpumACwVejQGRikMFAv+7Pf+hkbz2q/h0//wy/j4epcWbCiEO44BXZ+QgbN/kzu2D0Mv7QKKPX6KCirJPpEBfBAMB4l0ZQFDFpgCsEaLFkKOfwKECQpiB1WDpNZ+uD+17N5bQYkTkG1T6ktGgPXmCg0pnO31ZuClF3oe/dcZse4D5DiWWYKamTFXiMYT/41Ohonqt8rvBB4PwSeBsVbyBlZaFqrmFbchH2/bmZ6z4tNA024iOg0AUjjxYfjD/3L6gS9RfeGU1lrgUxyuKV0oZV0FWGMFY8cfiw9FBsPGMaWGxSqz8p6O9ILbPkRu7bNXU3hY7ggA1hv4pz5bOL33E51PPICM14s0FeEhEIdW41payuddDRBjwUIAOPDIQEsOOd+x/nVrqOUtP/cUYtffS0TF8HfmwHR8dPjYS/frXMe68/se8+O5PqphYmImQVDOQqHe4ESJ9er9jj8uQ4Hnrm0gS26YAI5huGD8+jveqbHgzj91Uss3X40PkqvB9Jv55MOkN4ioR/zzf9m6/n1/e/zbp/1mjDBbW2mNuRJPA5GwAURpimlR5vxh23f+jKWmhWvl7EvfQcO84cK5PQ/G6lraEUsNIFZzvG7N2uuGnzpjZwSjHIYt+DIqEyRIgoAFSCpR/sAp27/nxzNdxU+K1/E+cmb+qFyj9no/Pdvb29WGDRt8KRz9sj31wsc7nnjAr0NOpcgjsgJU6DamuwY3+ussBgoGJYohr2pl1uq7GLHWg0DfPTJ4bFW+MHhH795vrc8Mna0tnjmK/FCnaeKiVkogpFBhbq6iRqVLPsdynjFswCaB5+csN6/Q3LLmCCeXfTboCW23ETxFHtZFnurlVaiOvxvZ+9P/0P/0A6bFFVVe+h7vYU3TU7jg6Uqhai8DICvw2UVRubZkWXzHUfHmmUi0LoTT2AbEUihmz2Lkye+hsViApzQsFaGIx3p04zysiwFWIKzgga1ASMMX9rPpWSq55r2n0kvWbarue3z97kO4eps9uKV44vnN55/+nt9EBa3hh/VnDEPuxLm8SULBsikbgH4WDqhmHmrW3QudrgX6++F1nYHXdxL5njPgfN7XWrFmMNlgAaNcDlEpWbjEmVPxxCksHhWGRwyfIFkLU7/uIyax8v41RHTgjVp6EgHWazZRQNge8GL7PS881rfnO3fpEy+aNKuxXYaXmJ8uD1IrYVmqlYD/ioCScipgwqxB4okxJVuAljxckniNcpWDdPEcmCx8m0DcejA8fhxzCFqT+1hCBhRW6rMADEZelM3VzeLGW99X0HPW3ktU+9Tr5WlVHhr5038tp3f/x84ntvu1NKyU2JAONuQ6F4ENGUEvFbDYCjwWGFZQkkJ/Ig3f5K2THZGkLUmcDUEzWzgktpxpYjB8kHjB/sv3lOgyAUtAwiDR8FhhoOiZmXfcr2jxbV+jxOJ/E5UwRCHhNAYTRGRj0L3XOPu/16+6+y09Zw9TwhbEgklJdQgynQUbGvPKHNZ0iQ25cAFCKWhxFUDZIkQcUuKqGFmkyYOf74crCkqXkHUC9lPlB3mwsZMx5Ncdc3gXTiYGYMGVOi4RQoKFafCY37PrB/Emnfi6SO6tRMnTZfB4DfNWYfW6LBva+53fGNr7sG1Gltn6VCQNYicEWluVO6JRRe1pYoeloJpFWwPXDCI93AfrxjjmAo5oGNHwIHBsqVICUbmWVcwZr+QpH3aDwjJQFNhY40yRxhXfo/iiT4b0QFGSfRKL2CpHn4AGIkzU9C2pW/7b9avv1j0+W0tcaXqeVkGgKEAUCAoEHW7lpzLgc6CQw0KAMIQUfCgYshBlYFnALIhpC9El+HAR8xzEjAdfmdGK7TEBnwHIVL3KBdOErIayBGUDvichCwMfLpNG31kztPen8+35A18XyS8k2mRfqzaeoBZtC8R0/5l//vk9A7sfiqdLvUQoMlmCYxUIXrgZWCrno0ZX26rbXcaIj15wkwUq9C5LRIixg4RvwcbCWAuIhbY2EL0lDjcKc02j26V6V2NRU4NEYNmXIR2HXvwW4babfpGIzgAbJSphiADrkoaTiLATb/2ynbXyiJq5QsGIVfDgK/uaKlXKq/774cQTg1ptVOHUz/zcscfvsgOHvh2ASLt6tUErbAI3RFtt4fSB947sfCCe8vrJJUMGCh7HKkoyV3zgKwWi1374+6wBYvjFgq2fs4LT8278OwClkGgyyltFgHVJXpYA24mIvETrLb/mzrmxOIy4+KxFAuW4S8mLwVo7ZhvvAVzMYysn7CctU6j6GzODq8jqg3/TmG0iQKxo4Pl5NDmeHtzf7nmnXrge+bN/FC6p86s//oTNwMEvDR58ZjWd22cyXFBkSlU0xtO75jRdD7j6Bk3E8Uo04XYlH0Q5KCklWyg+Z1Wfrl+xlYhKwPooFIwA63JAa5MJciruY7Xzrtudvv5m1SfaOuBQzeaqAdcpJhON28b/NVj98klD2IVYQaPSzvk9O0zp/J4/Fen8t0BFyOPV8K6CFUl75i+5b9+vmlO7xGVWViwsB+GYFh+uLY1NC77BzSUPw0ab+pvfx7G5q/47EQ3LZeo9RoAV2eiE2ryZdW3zn8Xn33DESzdDAtH1kIaGLz5/KORTKDOGkrwqAV7ZqxpfKBn8+8L9EwVb5d+haotAwUDBQoMNkMIIn9v5ffHOHf0HQJoCbLmyoWHwe9shUlgxfHjfL/U+/X1T7+QJpCCkq1YzDYhMuGAxNlSuXNWyUtZVAmjVsFPmThsthVDwfN8kZy3RpfpF34Iz57/s2LFDY33kXUWA9cq8F4v77lNELd930ss2z1x1l+o3vm84kBMnGzbSykTV5TIuAW6uxASfNDy8ALDIYnwinlhAHBLUUFDCT1aBRSo9k5YttPIpNthr8kf2sjd89N8TkaC9/cqKW7RvUUSbTL573xY6ta8lOTwoDGHAA5GFEoESC0MMn1R5YbXSCmVp9P8lFMK9nGt5set5uWFgeSGg3KZVVt8hMaFPq2RA1ZIz/2abaF3zB0Tkr1/fHSXaI8C6Anbzzb7IDo1EzaM0Y0mHtK1yCgaWyILhw5JUxASuFbNQECEkNamhIzvFdu77U5GhO4MG5CujyCOyTdGGrb7vd3ysdHb/fbmTLxpXm2BJo8Lt9Qb1ysdthigspQj6BbOebxqW38E1c6//HBEdD8LiqFcwAqwr42VJwImUOqvq536yac07SoOqzhRVUiyqqpavcFL2Ynmq6exnfJJ/om2y8JSCmQVHfKr1hiR78El43Yc/LyIpbH/ljKUhgSFEen5OFTq+OvTyU24tZZnIJ0sU7v/iOborkQy/WFL9SiTYhcZtTBBWEO1g0GijZq/Uztwb9yG14HfC3GC0KhgB1hUFDBNUHjf9s9u88D8suOt+53yJfat0mA+6tsYbi4DAsEKIKVa5jpNGug6sgt9zT0hg98rGS3s7EW0yKHT9Qn7/Y4gNd1tFikqs4BNDWwPGGzc6CrxujG6h3mTRGOulmjmz+m3nddv8XwcRsH17xCB6GRZVuk9tJvQMvkzNI++Zc8u7P9Dz3Pf8xpgJVG6gwOWGVgo8BLpCk+6C8k+anM2y8rdprWaGgDuugJ9DVkJhi7QSGj6809Y3LfpTkexuYMu5y6XqLXOSiwy+N3/ssbf3Hdht6x1SvggEDGWDshFLY897onw6lS+G4JJKTab/pAou4aX/sgPDBkICxzAcEeStb0fcBtN68zuNbl2yiWjGM693z2bkYV3zoSEstmwxVLP8/vjCO74x860bdbcXL5VEC5jBsFBiwnaOK1izU04yQyoJ5snClkpYg3CFqmqbGA5t6CUGr5YtlFgwGVgqIkE+F3vOihk8dSOQ2xCKd/JlXseANTN77r8WzxzMxEpZOOITwYBF4NgyE+iFoRUuSKzTmJcrnosiujC8m3ILhG+DNWQBsUJJHDugG2n2O37ZcRas/X1yZz4a9gpGYBV5WK8uaIkIZAsYmP8RXuQU57qxj5168ruo8XpsihWzb+CIwKdL7+S/Ss8aEEGN8qn74B7JpGf/AUBfu5w4uOyViUjDwIEH64dOH0ST8oNHAelJ82oTtUaK2FGmF6LXe2yAiMIku4ekJyBycF7E5Ornqtab3uuhYdHfkJ75+bCaPWpsjgDrtQMtgEAOfllKHYea38L/efClR+PZ7lNegyOO8jxcyd7V6ur1ScDgguX5iaSkJiK4m/q3gRgJD/Wetug/s1okeydR8onLCGkCiSpz5n3xXGezl+82jjbKysXBqiIcMUHZwmjJwFQ6kq8uUI25B0QwrFBkLcNFx0usWuPWLLzpWHLm+ncR0eFt27apiJAvAqzXA7RIZLsimvlnIv1Px5pmfSF/fNfirt2P2FpmTjJA1ke1LPobNbMahKMacVu06D+l/f7DHwXwRHv7lktya7Zv3w4AyJ45+Wum44hkqAgDF5YUlNgpHb0JQz+5uq4rAzC+QqeO0dy73uOq2Tf+C+JLP0VER94ogh8RYF27OS0jstMhqv+piGxIra75owZ2P9H38hPGy/ZQnXYZtgQLgSENbTnkcLLQVkJOp6mT5+UEdEgxHxZQVpH1hbQ3NCZ+mtojqERZMhU6ECAKLosaOX0A0rL050Xkk0Q0MN3kezhZjUjPB/MHfnpH7vxRm1BK+ZN1C4wzexGACP4n/BUrl3ofA071iS6ajKPBDt+0UAAF/QEWDArpboQdGfGsKdTP4ZY1b82phav/nnnxJ0VsmTonAqsIsF5v4FrrBbxRdAbAb4t0O7VLV/+7zh3fQueZg35dzFUuisTig0WPJs8vMdwoS4hVVsZsCFjlZuqwwaY67Jtu5fcFnxIe824oAwEFAuf7pdB7NlUDtAAYmLbzuL5bAIgZ7vq413NMaSn4PjlgK6BQSXs63sv44x7NE9LUaD0ZoF4sFp7I3aSQ5hqB+jaIkTcsOa6hhtU36+ZVdwOpVR8kokdk2zaFjRslYmC48p5sZJcNWkGjtOz8goPtO34L8Xm/OOOuTYdmvHWj7qFGyvuOxGCgUIAWD1oCVRVL0ysap/Gl069xDFRWtRYIuUzG9UbcQve+jwMgtLdPOXZENnNZANXL9t8x2HEaWjlKhCHTHXqv8zUIPDyGJQUtBlqC3kYmYKhoTa52AaVv/VAhecsHHoTbfDsRPSI7dzrYuNFGYBV5WFdjiGgR8GgREf2rSPax2NLWTzVT6uO5w0/GznUe8Gq01UqEHAQJZCGZdK2tIohKF/pEVsospjzqDcjEYd+VgCzhoJLBEUvFvg6U+k6/hZgF66cjkrAyPKCRmyjX04hsn3UYbKCD5mvxK+HeBSFrlRrReJYMOwYUQ4odmToMxgTfm0jh5oJjIA4bshmGHWQRs4MeSeOqm1Xrktt70HLru4hoV/gbREReNDMiwLrqc1vh6lkHgH8vMvJAZvacL2dP7mnp2vUwEsWC1CoiskUgZEqYjoc1KqD6ejgYEmobChwCD/V3ic0N32qNmU1EZwIPauskwLUxPMnem0oj3RIzBcss7ENVwq6pKIfLNWXj35TX6PwBCqmzDISAoZIypnGOali+FrXL1j0PNHyCiHZJwLoQeVURYL2hQMuICGHXLk2U/oFI9ubU8vr7mpD8TO7UgZr+sy95tQwdg5BYPapzCJ6wQt7S2DyLTDilqBLZE5cT8hfSJF8gZ4iJkWLs5ygETQNLisgrmpQdTplSx7sA/COwnoFJAGv7dgEAr7/3Rnv+FMVhSaChSAAmiKgx9CsTHSdNkFsiufDQZRpe1UQeWCUDKMHKRsBpaGHgBhX4UkCMDPKipEccU7vqNp2ce/Mhd+aK3yVq/GHoVUWJ9Qiw3rieFoAwIZ86A+DzIn2cXnjTlvzLjzf17duBVKHPphUxxIAgYOuEXOHjJiFNAFYTrOyV80GVFcQJasEuUhkwxWcIBAbBwicFrSCmv1Nsduh+AP+4fXv35I7O/v0iIip3+tHldqAHCWZIuZUpEGG/INyjKfydiwLW5UbDY7oTQvogArR4AespO+grWVNMt6rWdW/T7qyV7Ry77heIqEtkMwNbEHlVr51FSfdXDbjChLyIJmr4HxybtzS16t7fb7zz5wt29mruM76XU64IO1BhrDe+LeVqsDJIKDFwSKgw1EN+bmC+iDj792+Si+eINjNt3WoBtJZGRpZmhwYAVny1V6UJMSy7cLgIsVnTU4obXrFBzXjnL+XiC+/4HRVfuoGIugKW0K1RCBh5WNeUtxUm5EFE1Afgv4kMvpxsnv2F0pkVc0698CQSIz1+nWat4EHIG5OvmqzKqZKYr64ILz+FmC/0n8zF51U5gU+WK/VJIgKphJwBCZ3DzLmRXph831IAs7duxfFpiH66Jj+kHesB6opd11Gf6BXQVkvZnarUXQlAjCJc9Ptx322dr9tWvh3uzGXPIDbr14li+0KvSqIQMAKsaxi4KjTDioh+KCKr3evmbGpLzviMPftiffdLu0wdlThGQlZGM1lXg5MlFHClcFAGC20LKA33AEC4ErblIt8srxAWlmi/qCCeARx1dd8ngl8qSl670njb+7W0LP2B23TL32O7fog2kSkrUwNbo0EdAdabIrflhx7JIID/KVJ4HDNmflw1zP3Dzj3tSIz0mLT2lWM9iABKyrp4gYgoYCEXtPBN0LsiPLaskwAwj/23VIuv8ig4lb2qsFiVLQKdPigQiNjzTIKggNwaAGdGgWm8NQfvF4cyVMoRiGyI3KPeICmAuKpqf3oS9FLNohP+1nRy7RyuNPikgnwhCQgCxwqs1TJotdCM+Vy3/DZKLLnhL4A5m4moFFRWRIn1CLDepGFi4G21K6L4ywD+SKQrPrtx/m8NvfSM03tkp6nDMCfYJzY2DAs5BJHpklSOW/cvLwnS+OxUGbTogo9WPhzyVZWxjYXEsYZQGp4xBpjGW3sYuuaG7oWfD7Ux5CJgOyqhRtMsoJfLcEElDHCVhESBAihxUDBkB50MJ1bcRnXX39nP8Vm/S5T+5xCowkbviGwvAqzI2+Lw378rIp9turX+Y02Ll33qePt2yWXP+bVKaUcCDnlDOlC2QekKHsj0PkMV74eglMDPj4Cyg5MeSIhXKBWHW/zCEBSFYHSRef9ahL8BZ5VAWR8Chg+Nbk9bmrmIm265txSbsfz/AdLfIUp3iuzQwHoTcVdFgBVZlbcFALJtmyKiowA2i5w/Pfcd6c+NHN3ldOx7xtazR2kqBJHSBHEPVSWNL6cGacowKhRRKAOWJgClHGypGB+DTNXAEFR7+yISz3U8dVN+uA8ZaxW5PGGfXjWFDIee30S0Oa+0kt+GyXpRDoaNY0dULZI33MZNa+7s5FjrvyOqfTA8/ij8iwArsouCx6agBCLg+W75R5GR3bWZtl/hVMNv9/6sHZzN2ZTWLNa+rpl4QVAH45fyML69G8AX2idCrKpT8/xsUkwRmq6CJYQwJ5gtGes1zuX5d3wAaF3y+0DrF4koG3q8UcNyBFiRTdvbCnImuwHsFjn3Y7eh8V96XvpJ2j9+0G8mR3sgiAT5KMNBIr6yrkgyJrFe7aFMtvw/HaLAaperONyPBArrRCQBUGESqhmh7JBxTRGGFch6EMhoGYVMhL+XlyoaX3RLQmDRKGkPlgQxX4MsoceDn1j2Vt268o69aF74N0RNX63ycqPwLwKsyC4RuAJvC7sUUdv3RPo/0Fbb+NWR2E9nd770lF/nitYWATVLyHRZmbTWXDDvR8MomcJ3mq6XxSS+D1vK1wFQ5YW/i3xcwSuxEhPUdlRWAF/9/LUQYMgi5gugFDzloscnM+P2d2h30bqXkVp2LxF1hwIjNgKrCLAie2Xelg0FC34qIusy61L/h+pTt51/+kd+a8zRrleEFsCv6kCcyIsqF5hO5kVdCn1ywLJgIZ7nT4I8ASUycEM8kWzJlYo2oaSi4FU5zlcRt2zQIQXHKPgmIf2ua+rveJd2l935E3Ds4yFYORGzQgRYkV054PJD4YIOEXl3zQr9lZiqub/jyYdMmyLFtowZdrLfmNobqWbXnOLzBADWg/EK00hK+S6sx7C+JZ6AxkWmfR0uuaKdBSBWGFZx9EqNnf+2jRozFv9nUrP+LDwGjsDqjWdRL+FVD1obqopNF3zYXfLWv55567vVQEEZDxr2Nc7CB/WWglKhOI1Pe+IVCoC1V0yrcbpHyQLAZ3SxY5rXv0dh1vWfhpr757Jjs55GO1FkEWBF9kpCxCCvtQXg2f/JnX/rt5Mr7lJDtmiYCoBISOzHYBGwoLIpUEBxXPUeX1SrkAFRE25iGdYwBEzGK5madKIByK+ZeBxtD18LQKkALRRqNk4nlBu7CY0NWS8mK0+QcB8ODDvwmdFfEmm64R0qtWjdrxI1/wkAwvotJgKrKCSM7DUCrZAo8OOJJTfcnjt/oKU4dEacChFNkIS//JrsyYVgg0pxgrUCRVCATU75i+WMvNArLhafLCy0ICgIlDVgEoxYa9Xc5ahbdH0H0PL1qpKFqGI98rAie41Ba0i3zNmeWXYnDdmMNeyAAaigaGDat/Vi3spknw9W+wTG+ABkSk9FLv0cp513q2aqEFIIWCU8EICsdWzLXe9nZJr/lohKADgCqwiwInsdTEQIPHuL27Z82M+0cdFSSENng37DaYDQROHVZJXvRASufG6a5vmjFC7T/NJkAFr9/kRgSwDAGgO+Ns3Lb9OIz/oS4P190GaDqGwhAqzIXg8vK/QWelWmcdvM5avJM7BMBBYKykjp2jx3a+1FlZ45XC31SUsh3sSmbsEAnLl/QjQ3D6y3kXcVAVZkr6OTBQDQbVu8uraijdcqZbQYxAH2A0/r8jw3WGsnLyEQAchMSMN8ofkQ8Ssc8xck/kkB7IzdxrligqoEPBOECQYMCw0JG8ItdOVbRbKW65uJ61uPEdE52bw5WhGMACuy19vLCpgvcdaNZ55LNc1AyRgrVBZCfS2cCbkCn6UJtku6EuMvDIq+ldrGNiRrm7tEhLBlSzRgIsCK7PW39UxE4tY0fCfRNAdFErEB2960FuMqNMhjikbLuaGpvovpgYujAVyYkxK5THwaBezKcVbOQQL1IYsY6XSzh2TTF8IwkKKxEgFWZK8/YAVhTmz+9/IUy/uOowyshDpV0w4Bx4Z/ZWCZ6vsC7SggIJuZfICVmU5lUt/oEgELIOJx5yAQwLrJjMob3aGcGd8NPx6FgxFgRXYVWBkCjpCb7FTxBAlErsxPCi6mEV9mW7ACC6gpyt01WClYGWUUvXB/E+nQ0xTbhWEmgSBWbCJTj2Qi/Yzxiiw7Nuso2R4BVmRXlymdqiePM9AWUJZgiS+oGL/AqxIB2WCDsYCxEDEQeBD4sOJNsJUg4olyY2p4qNgHOHsm9mI2hq9xkIrDEgMkVbVTIaW8GFgJ9gcywRZW1hM0mJwJNwiHK4ajACfsgMQAiTRQ2xJyWq2PRkcEWJFdbZ6WTqRdUk5wQ+VC72P6v2QhNtgmCyOJGKyUTCfcKoduo+DyKpm18IwAThw6nuyJhkUEWJFdRRa26DAAy9rZG0ulYE21SNiFQFNdGT42CR7+zQYqOWwBFb6OD+DK35se6Z+uFLG+uqnvIJw0xKBYGtpxnwQQOVgRYEV2dVk7E5El4lNOPA1bkcF5BUBYtfEEf6sEYdNjKZUyrQy9yot1TAKwhlFxQSJZisZGBFiRXa03MRZ3oVQIDHLZISFVwZWE20TODAmBeDqaqKSVdoKku7y6IaFABErr4ZFcEWh8Jnh3fdSOc41ZxNZwDZglI54ThHRWU0iMMBYghKkSPJX/h8fRKFtW40BKML4Fj4TBFAMpdzrDa6AgKMF1tRIDwzL2GMaFpBVPaQpvbKJew7J2rFIEANHKYORhRXbV3kQmKHXpKvAXW0mc6juGCMp1Jv1Y+Lq/mMv1OE48LGl9DayqDzqyyMOK7Gr0sBSPdYou4pWUvZnylJbxJe3TgBQLgmEFTCskBJPjkiUOaW+mIUN/uaucIoHsvS8CIMphRYAV2dVqYgwZa8GX2YpXXa45FdWDECBag5UzrQpyUjrgqqoK46aVzxJcpNj04oAsYqwbdx0gtxBAD167xsrIIsCKbNoeVsH3bclagKwRsVbEkozPBdkxSBVwlI6vFpdKH2JVSeaYz/jE8MDMTiw5ndCLdMIaYWPFgkxQjDW+HagaU6oFl6fGtdHvsiHyPPEy8YSDwtAqAM8B7YyoNScCrMiuEmsPQSRvn3TSbb/WXzfLTcQ0EvEUUxlqQtyq8KKH/61OwVc8H5gq/vSyO6WqvCJBqWSQmnUdiJ2fAihsm0CAlIhkx47NGkChKMnnMotv/mDx7AHE0rXjmmuocnxjXLixDiDK3TXV51N+LX/GFvMApZSNNwOaTgEAtndH3tU1ZlFy8o0cCko4u/NnZ/tmeLsUcs2wpZxXKDxFRGJtmYc9SMwDwITvIVx9sQG9sg0rugKgK+saEomQKE2z3ZqGeezUvoeSs09fTIEmoL/ZKkPdR5ckeOT/l+LwfM/4ewhEgrDi1YapJ6rOwalw1wymwEGyCNW4xI7HKzArgogohxZZ1udyfvxEw+wbtyIQR40AK7LIrmIAU9NMhr8Oz7no2RhZ5GFFFnpa1d6E7NihsX40ZAQw2qbSPu7fk4SaE/+t3dLWrXb8Pi96bJs3M1auJNq0yYjs0Ggft+/2ixzfRMd4seNaDwAbDLCN0d5MtGGDH42KyCJ7o4SIkUUWWWSRRRZZZJFFFllkkUUWWWSRRRZZZJFFFllkkUUWWWSRRRZZZJFFFllkkUUWWWSRRRZZZJFFFllkkUUWWWSRRRZZZJFFFllkkUUWWWSRRRZZZJFFFllkbxz7v+nJX/9Ls35LAAAAAElFTkSuQmCC"
            alt="emblem"
            className="hero-logo"
            style={{
              width: 260,
              height: 260,
              objectFit: "contain",
              flexShrink: 0,
              filter: "drop-shadow(0 4px 24px rgba(0,0,0,0.2))",
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: "#f0f4ff", padding: "24px 24px" }}>
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 12,
          }}
        >
          {h.stats.map((s, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "16px 8px",
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(20px, 4vw, 30px)",
                  fontWeight: 800,
                  color: "#1a5276",
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  color: "#7f8c8d",
                  fontSize: "clamp(10px, 1.5vw, 13px)",
                  marginTop: 4,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Goal + Centers */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
          }}
        >
          <div>
            <Img
              src={IMGS.children1}
              alt="children learning"
              style={{ height: 200, marginBottom: 20 }}
            />
            <h2
              style={{
                color: "#1a5276",
                fontSize: 20,
                fontWeight: 700,
                margin: "0 0 10px",
              }}
            >
              {h.goalTitle}
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "#2c3e50",
                lineHeight: 1.75,
                margin: "0 0 14px",
              }}
            >
              {h.goalText}
            </p>
            <button
              onClick={() => onNavigate("mission")}
              style={{
                padding: "9px 18px",
                background: "#1a5276",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {h.goalBtn}
            </button>
          </div>
          <div>
            <Img
              src={IMGS.classroom}
              alt="classroom"
              style={{ height: 200, marginBottom: 20 }}
            />
            <h2
              style={{
                color: "#1a5276",
                fontSize: 20,
                fontWeight: 700,
                margin: "0 0 10px",
              }}
            >
              {h.centersTitle}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {h.centers.map((c, i) => (
                <div
                  key={i}
                  onClick={() => onNavigate(c.id)}
                  style={{
                    padding: "12px 14px",
                    background: "#f0f6ff",
                    borderRadius: 10,
                    cursor: "pointer",
                    borderLeft: "4px solid #1a5276",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#e0eeff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#f0f6ff")
                  }
                >
                  <div
                    style={{ fontSize: 11, color: "#7f8c8d", marginBottom: 2 }}
                  >
                    {c.year}
                  </div>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#1a3a5c",
                      fontSize: 14,
                      marginBottom: 2,
                    }}
                  >
                    {c.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#666" }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Color strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
            marginTop: 32,
          }}
        >
          {[IMGS.teamwork, IMGS.kids_play, IMGS.partnership].map((src, i) => (
            <Img
              key={i}
              src={src}
              alt="center activity"
              style={{ height: 140 }}
            />
          ))}
        </div>

        {/* Principles */}
        <div style={{ marginTop: 44 }}>
          <h2
            style={{
              textAlign: "center",
              color: "#1a5276",
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            {h.principlesTitle}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
              gap: 10,
            }}
          >
            {h.principles.map((p, i) => (
              <div
                key={i}
                style={{
                  textAlign: "center",
                  padding: "14px 10px",
                  background: "#fff",
                  borderRadius: 12,
                  border: "1px solid #e8f0fe",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>{p.icon}</div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#1a3a5c",
                    lineHeight: 1.4,
                  }}
                >
                  {p.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* News banner */}
        <div
          style={{
            marginTop: 40,
            background: "linear-gradient(135deg, #e8f4fd, #e8f5e9)",
            borderRadius: 14,
            padding: "22px 20px",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "#7f8c8d",
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 6,
            }}
          >
            {h.newsDate}
          </div>
          <h3 style={{ margin: "0 0 8px", color: "#1a5276", fontSize: 17 }}>
            {h.newsTitle}
          </h3>
          <p
            style={{
              fontSize: 14,
              color: "#2c3e50",
              lineHeight: 1.65,
              margin: "0 0 12px",
            }}
          >
            {h.newsText}
          </p>
          <button
            onClick={() => onNavigate("history")}
            style={{
              padding: "8px 16px",
              background: "#1a5276",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {h.readMore}
          </button>
        </div>
      </div>
    </div>
  );
}

function HistoryPage({ onNavigate, t }) {
  const h = t.history;
  return (
    <PageWrapper title={h.pageTitle} subtitle={h.subtitle}>
      <Img
        src={IMGS.children2}
        alt="children"
        style={{ height: 220, marginBottom: 28 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          marginBottom: 36,
        }}
      >
        {h.timeline.map((item, i) => (
          <div
            key={i}
            style={{ display: "flex", gap: 16, alignItems: "flex-start" }}
          >
            <div style={{ textAlign: "right", minWidth: 90, paddingTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: item.color }}>
                {item.year}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: item.color,
                  marginTop: 12,
                }}
              />
              {i < h.timeline.length - 1 && (
                <div style={{ width: 2, height: 36, background: "#e0e0e0" }} />
              )}
            </div>
            <div
              style={{
                flex: 1,
                padding: "9px 14px",
                background: "#f8f9ff",
                borderRadius: 8,
                border: `1px solid ${item.color}33`,
              }}
            >
              <div style={{ fontSize: 14, color: "#2c3e50" }}>{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>{h.center1Title}</SectionTitle>
      <p style={{ color: "#555", fontStyle: "italic", marginBottom: 14 }}>
        {h.center1Slogan}
      </p>
      <p style={{ color: "#2c3e50", lineHeight: 1.75, fontSize: 15 }}>
        {h.center1p1}
      </p>
      <p style={{ color: "#2c3e50", lineHeight: 1.75, fontSize: 15 }}>
        {h.center1p2}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
          marginTop: 16,
        }}
      >
        <Card accent="#e74c3c">
          <h3 style={{ color: "#1a5276", marginTop: 0, fontSize: 16 }}>
            {h.challengesTitle}
          </h3>
          <BulletList items={h.challenges} />
        </Card>
        <Card accent="#1a8a6e">
          <h3 style={{ color: "#1a5276", marginTop: 0, fontSize: 16 }}>
            {h.teamTitle}
          </h3>
          <BulletList items={h.team} icon="→" />
        </Card>
      </div>

      <Img
        src={IMGS.teamwork}
        alt="team"
        style={{ height: 180, margin: "24px 0" }}
      />

      <SectionTitle>{h.center2Title}</SectionTitle>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        <Card accent="#f39c12">
          <h3 style={{ color: "#1a5276", marginTop: 0, fontSize: 16 }}>
            {h.prereqTitle}
          </h3>
          <BulletList items={h.prereqs} icon="💡" />
        </Card>
        <Card accent="#1a5276">
          <h3 style={{ color: "#1a5276", marginTop: 0, fontSize: 16 }}>
            {h.uniqueTitle}
          </h3>
          <BulletList items={h.unique} icon="💡" />
        </Card>
      </div>
      <Card accent="#1a8a6e">
        <h3 style={{ color: "#1a5276", marginTop: 0, fontSize: 16 }}>
          {h.resultsTitle}
        </h3>
        <BulletList items={h.results} icon="📌" />
      </Card>

      <SectionTitle>{h.intlTitle}</SectionTitle>
      <Card>
        <p
          style={{
            color: "#2c3e50",
            lineHeight: 1.75,
            fontSize: 15,
            margin: "0 0 14px",
          }}
        >
          {h.intlp}
        </p>
        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              fontWeight: 600,
              color: "#1a5276",
              marginBottom: 6,
              fontSize: 14,
            }}
          >
            {h.delegatesTitle}
          </div>
          <BulletList items={h.delegates} icon="👤" />
        </div>
        <div
          style={{
            background: "#f0f8ff",
            borderRadius: 8,
            padding: 14,
            borderLeft: "4px solid #1a5276",
          }}
        >
          {[h.q1, h.q2, h.q3].map((q, i) => (
            <p
              key={i}
              style={{
                margin: i < 2 ? "0 0 8px" : "0",
                fontSize: 14,
                color: "#2c3e50",
              }}
            >
              {q}
            </p>
          ))}
        </div>
      </Card>
    </PageWrapper>
  );
}

function MissionPage({ t }) {
  const m = t.mission;
  return (
    <PageWrapper title={m.pageTitle}>
      <Img
        src={IMGS.partnership}
        alt="partnership"
        style={{ height: 200, marginBottom: 24 }}
      />
      <Card accent="#1a5276">
        <h2 style={{ color: "#1a5276", marginTop: 0 }}>{m.goalTitle}</h2>
        <p style={{ fontSize: 16, color: "#2c3e50", lineHeight: 1.75 }}>
          {m.goalText}
        </p>
      </Card>
      <SectionTitle>{m.activitiesTitle}</SectionTitle>
      <BulletList items={m.activities} />
      <SectionTitle>{m.principlesTitle}</SectionTitle>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 14,
          marginTop: 14,
        }}
      >
        {m.principles.map((p, i) => (
          <div
            key={i}
            style={{
              padding: 18,
              background: "#f0f6ff",
              borderRadius: 10,
              textAlign: "center",
              border: "1px solid #d6e8f7",
            }}
          >
            <div style={{ fontSize: 26, marginBottom: 8 }}>{p.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1a3a5c" }}>
              {p.title}
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

function CenterPage({ onNavigate, t }) {
  const items = [
    { id: "history", icon: "📖" },
    { id: "structure", icon: "🏗️" },
    { id: "team", icon: "👥" },
    { id: "partners", icon: "🤝" },
  ];
  return (
    <PageWrapper title={t.nav.center}>
      <Img
        src={IMGS.building}
        alt="academy"
        style={{ height: 200, marginBottom: 24 }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16,
        }}
      >
        {items.map(({ id, icon }) => (
          <div
            key={id}
            onClick={() => onNavigate(id)}
            style={{
              padding: 24,
              background: "#f0f6ff",
              borderRadius: 12,
              cursor: "pointer",
              textAlign: "center",
              border: "1px solid #d6e8f7",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#e0eeff")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#f0f6ff")}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontWeight: 600, color: "#1a5276" }}>{t.nav[id]}</div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

function JoinPage({ t }) {
  const j = t.join;
  return (
    <PageWrapper title={j.pageTitle}>
      <Img
        src={IMGS.kids_play}
        alt="kids"
        style={{ height: 200, marginBottom: 20 }}
      />
      <Card accent="#1a8a6e">
        <h2 style={{ color: "#1a5276", marginTop: 0 }}>{j.cardTitle}</h2>
        <p style={{ fontSize: 15, color: "#2c3e50", lineHeight: 1.75 }}>
          {j.cardText}
        </p>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16,
          marginTop: 20,
        }}
      >
        {j.roles.map((r, i) => (
          <div
            key={i}
            style={{
              padding: 20,
              background: "#f0f6ff",
              borderRadius: 12,
              border: "1px solid #d6e8f7",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{r.icon}</div>
            <div style={{ fontWeight: 700, color: "#1a5276", marginBottom: 6 }}>
              {r.role}
            </div>
            <div style={{ fontSize: 13, color: "#555" }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

function Footer({ onNavigate, t }) {
  const f = t.footer;
  const links = [
    { id: "home" },
    { id: "history" },
    { id: "mission" },
    { id: "join" },
  ];
  return (
    <footer
      style={{
        background: "#0a2e52",
        color: "rgba(255,255,255,0.7)",
        padding: "36px 24px",
        marginTop: 60,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 28,
        }}
      >
        <div>
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              marginBottom: 10,
            }}
          >
            {f.name}
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>{f.org}</div>
        </div>
        <div>
          <div
            style={{
              color: "#fff",
              fontWeight: 600,
              marginBottom: 10,
              fontSize: 13,
            }}
          >
            {f.links}
          </div>
          {links.map(({ id }) => (
            <div
              key={id}
              onClick={() => onNavigate(id)}
              style={{ fontSize: 13, marginBottom: 7, cursor: "pointer" }}
              onMouseEnter={(e) => (e.target.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255,255,255,0.7)")
              }
            >
              {t.nav[id]}
            </div>
          ))}
        </div>
        <div>
          <div
            style={{
              color: "#fff",
              fontWeight: 600,
              marginBottom: 10,
              fontSize: 13,
            }}
          >
            {f.intlTitle}
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>{f.intlText}</div>
        </div>
      </div>
      <div
        style={{
          maxWidth: 1200,
          margin: "20px auto 0",
          paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center",
          fontSize: 11,
        }}
      >
        {f.copy}
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en");
  const t = T[lang];
  const navigate = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const props = { onNavigate: navigate, t };

  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage {...props} />;
      case "history":
        return <HistoryPage {...props} />;
      case "mission":
        return <MissionPage {...props} />;
      case "center":
        return <CenterPage {...props} />;
      case "join":
        return <JoinPage {...props} />;
      default:
        return <EmptyPage title={t.nav[page] || page} {...props} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8faff",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <Navbar
        current={page}
        onNavigate={navigate}
        lang={lang}
        setLang={setLang}
        t={t}
      />
      {renderPage()}
      <Footer onNavigate={navigate} t={t} />
      <style>{`
  *, *::before, *::after { box-sizing: border-box; }
  html, body { overflow-x: hidden; max-width: 100%; }
  body { margin: 0; }
  button { font-family: inherit; }
  img { max-width: 100%; display: block; }
  @media (max-width: 900px) {
    .desktop-nav { display: none !important; }
    .mobile-menu-btn { display: block !important; }
  }
  @media (max-width: 640px) { .hero-logo { display: none !important; } }
  @media (max-width: 500px) {
    .timeline-year { min-width: 60px !important; font-size: 10px !important; }
  }
  @media (max-width: 640px) {
    .hero-logo { display: none !important; }
  }
`}</style>
    </div>
  );
}
