(() => {
  "use strict";

  /* =========================================================================
   * SECTION 1: CONSTANTS & DEMO SEED CONFIGURATION
   * ========================================================================= */
  const STORAGE_KEY = "skillswap_state_v1";
  const PREFS_KEY = "skillswap_prefs_v1";
  const STARTING_CREDITS = 10;
  const MAX_ACTIVE_BOOKINGS = 3;
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
  const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

  const CATEGORIES = [
    "Technology",
    "Programming",
    "Design",
    "Languages",
    "Music",
    "Academics",
    "Career Development",
    "Lifestyle"
  ];

  const LEVELS = ["Beginner", "Intermediate", "Advanced"];
  const DURATIONS = [30, 60];

  const DEMO_MEMBERS = [
    { id: "m-aarav", name: "Aarav", startingCredits: STARTING_CREDITS, focus: "Full-Stack Web & Algorithms", bio: "CS junior mentoring JavaScript, Git, and graph algorithms." },
    { id: "m-meera", name: "Meera", startingCredits: STARTING_CREDITS, focus: "UI/UX & Design Systems", bio: "Product design lead helping peers master CSS Grid and Figma." },
    { id: "m-rohan", name: "Rohan", startingCredits: STARTING_CREDITS, focus: "Data Science & Mathematics", bio: "Applied math & Python enthusiast breaking down Pandas and linear algebra." },
    { id: "m-sara", name: "Sara", startingCredits: STARTING_CREDITS, focus: "Languages & Public Speaking", bio: "Debate captain teaching conversational Spanish, pitches, and academic writing." },
    { id: "m-kabir", name: "Kabir", startingCredits: STARTING_CREDITS, focus: "Acoustic Guitar & Music Theory", bio: "Campus musician teaching chord mastery and ear training." },
    { id: "m-ishita", name: "Ishita", startingCredits: STARTING_CREDITS, focus: "Career Prep & Study Systems", bio: "Placement coordinator coaching resumes, portfolios, and mindful time-blocking." }
  ];

  function buildSeedSlots(nowMs, offsetsMinutes) {
    return offsetsMinutes.map((mins) => new Date(nowMs + mins * 60000).toISOString());
  }

  function createInitialState(nowMs = Date.now()) {
    const offers = [
      {
        id: "off-1",
        title: "Modern CSS Grid & Responsive Layouts",
        mentorId: "m-meera",
        category: "Design",
        level: "Intermediate",
        duration: 60,
        cost: 3,
        rating: 4.8,
        ratingCount: 6,
        ratingSum: 28.8,
        featured: true,
        description: "Build fluid multi-column layouts using CSS Grid, Flexbox, and clean responsive breakpoints without frameworks.",
        slots: buildSeedSlots(nowMs, [-120, 2, 50, 300, 1500, 3100]),
        createdAt: new Date(nowMs - 8 * 86400000).toISOString()
      },
      {
        id: "off-2",
        title: "JavaScript DOM & Async Fundamentals",
        mentorId: "m-aarav",
        category: "Programming",
        level: "Beginner",
        duration: 60,
        cost: 3,
        rating: 4.9,
        ratingCount: 8,
        ratingSum: 39.2,
        featured: true,
        description: "Master event delegation, state-driven rendering, Promises, and clean vanilla JS architecture.",
        slots: buildSeedSlots(nowMs, [-120, 2, 45, 320, 1600, 3400]),
        createdAt: new Date(nowMs - 7 * 86400000).toISOString()
      },
      {
        id: "off-3",
        title: "Python Data Analysis with Pandas",
        mentorId: "m-rohan",
        category: "Technology",
        level: "Intermediate",
        duration: 60,
        cost: 4,
        rating: 4.7,
        ratingCount: 5,
        ratingSum: 23.5,
        featured: false,
        description: "Clean real-world CSV datasets, write grouped aggregations, and spot patterns fast with Pandas.",
        slots: buildSeedSlots(nowMs, [55, 360, 1800, 4200]),
        createdAt: new Date(nowMs - 6 * 86400000).toISOString()
      },
      {
        id: "off-4",
        title: "Conversational Spanish for Beginners",
        mentorId: "m-sara",
        category: "Languages",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.9,
        ratingCount: 7,
        ratingSum: 34.3,
        featured: true,
        description: "Practice everyday introductions, travel phrases, and confident pronunciation in a relaxed 30-minute dialogue.",
        slots: buildSeedSlots(nowMs, [2, 40, 290, 1440, 2900]),
        createdAt: new Date(nowMs - 5 * 86400000).toISOString()
      },
      {
        id: "off-5",
        title: "Acoustic Guitar Chord Transitions",
        mentorId: "m-kabir",
        category: "Music",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.6,
        ratingCount: 4,
        ratingSum: 18.4,
        featured: false,
        description: "Fix buzzing barre chords, improve strumming rhythm, and smoothly transition between open progressions.",
        slots: buildSeedSlots(nowMs, [65, 420, 2100, 4600]),
        createdAt: new Date(nowMs - 5 * 86400000).toISOString()
      },
      {
        id: "off-6",
        title: "Resume & Technical Portfolio Review",
        mentorId: "m-ishita",
        category: "Career Development",
        level: "Intermediate",
        duration: 30,
        cost: 2,
        rating: 5.0,
        ratingCount: 9,
        ratingSum: 45.0,
        featured: true,
        description: "Line-by-line feedback on project bullet points, impact metrics, and GitHub showcase clarity.",
        slots: buildSeedSlots(nowMs, [35, 310, 1550, 3800]),
        createdAt: new Date(nowMs - 4 * 86400000).toISOString()
      },
      {
        id: "off-7",
        title: "Data Structures & Graph Algorithms",
        mentorId: "m-aarav",
        category: "Programming",
        level: "Advanced",
        duration: 60,
        cost: 5,
        rating: 4.9,
        ratingCount: 11,
        ratingSum: 53.9,
        featured: false,
        description: "Deep dive into BFS, DFS, Dijkstra, and topological sort with live whiteboard problem-solving.",
        slots: buildSeedSlots(nowMs, [70, 480, 2400, 5200]),
        createdAt: new Date(nowMs - 4 * 86400000).toISOString()
      },
      {
        id: "off-8",
        title: "Figma Component Libraries & Prototyping",
        mentorId: "m-meera",
        category: "Design",
        level: "Advanced",
        duration: 60,
        cost: 4,
        rating: 4.8,
        ratingCount: 5,
        ratingSum: 24.0,
        featured: false,
        description: "Structure auto-layout variants, design tokens, and interactive clickable flows in Figma.",
        slots: buildSeedSlots(nowMs, [85, 520, 2600, 5600]),
        createdAt: new Date(nowMs - 3 * 86400000).toISOString()
      },
      {
        id: "off-9",
        title: "Calculus & Linear Algebra Problem Solving",
        mentorId: "m-rohan",
        category: "Academics",
        level: "Intermediate",
        duration: 60,
        cost: 3,
        rating: 4.7,
        ratingCount: 6,
        ratingSum: 28.2,
        featured: false,
        description: "Build intuition for eigenvalues, matrix transformations, and multivariable optimization step by step.",
        slots: buildSeedSlots(nowMs, [95, 600, 2800, 6100]),
        createdAt: new Date(nowMs - 3 * 86400000).toISOString()
      },
      {
        id: "off-10",
        title: "Public Speaking & Pitch Delivery",
        mentorId: "m-sara",
        category: "Career Development",
        level: "Beginner",
        duration: 30,
        cost: 1,
        rating: 4.8,
        ratingCount: 4,
        ratingSum: 19.2,
        featured: false,
        description: "Structure a crisp 3-minute project demo pitch and eliminate filler words with live coaching.",
        slots: buildSeedSlots(nowMs, [30, 260, 1700, 4900]),
        createdAt: new Date(nowMs - 2 * 86400000).toISOString()
      },
      {
        id: "off-11",
        title: "Mindful Study Habits & Time Blocking",
        mentorId: "m-ishita",
        category: "Lifestyle",
        level: "Beginner",
        duration: 30,
        cost: 1,
        rating: 4.6,
        ratingCount: 5,
        ratingSum: 23.0,
        featured: false,
        description: "Design a sustainable weekly exam prep routine without burnout using realistic energy blocks.",
        slots: buildSeedSlots(nowMs, [25, 240, 1900, 5400]),
        createdAt: new Date(nowMs - 2 * 86400000).toISOString()
      },
      {
        id: "off-12",
        title: "Music Theory & Ear Training Basics",
        mentorId: "m-kabir",
        category: "Music",
        level: "Intermediate",
        duration: 60,
        cost: 3,
        rating: 4.8,
        ratingCount: 3,
        ratingSum: 14.4,
        featured: false,
        description: "Recognize intervals, chord qualities, and key signatures by ear to transcribe songs faster.",
        slots: buildSeedSlots(nowMs, [110, 660, 3300, 6800]),
        createdAt: new Date(nowMs - 1 * 86400000).toISOString()
      },
      {
        id: "off-13",
        title: "Git, GitHub & Open Source Workflows",
        mentorId: "m-aarav",
        category: "Technology",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.7,
        ratingCount: 6,
        ratingSum: 28.2,
        featured: false,
        description: "Learn branching, resolving merge conflicts, rebasing cleanly, and submitting great pull requests.",
        slots: buildSeedSlots(nowMs, [48, 390, 2200, 6400]),
        createdAt: new Date(nowMs - 12 * 3600000).toISOString()
      },
      {
        id: "off-14",
        title: "Academic Essay Structure & Citations",
        mentorId: "m-sara",
        category: "Academics",
        level: "Intermediate",
        duration: 30,
        cost: 2,
        rating: 4.5,
        ratingCount: 3,
        ratingSum: 13.5,
        featured: false,
        description: "Sharpen thesis statements, paragraph transitions, and APA/IEEE citation accuracy for term papers.",
        slots: buildSeedSlots(nowMs, [75, 500, 2700, 7200]),
        createdAt: new Date(nowMs - 4 * 3600000).toISOString()
      }
    ];

    return {
      version: 1,
      activeMemberId: "m-aarav",
      members: DEMO_MEMBERS.map((m) => ({ ...m })),
      offers,
      bookings: [],
      transactions: [],
      escrow: [],
      reserve: [],
      notifications: []
    };
  }

  /* =========================================================================
   * SECTION 2: CENTRALIZED BUSINESS RULES & ACCOUNTING ENGINE
   * All financial, booking, slot, overlap, cancellation, completion,
   * escrow, reserve, and rating validations live exclusively here.
   * ========================================================================= */
  const BusinessRules = (() => {
    function getMember(state, memberId) {
      return state.members.find((m) => m.id === memberId) || null;
    }

    function getOffer(state, offerId) {
      return state.offers.find((o) => o.id === offerId) || null;
    }

    function getBooking(state, bookingId) {
      return state.bookings.find((b) => b.id === bookingId) || null;
    }

    // Balance = 10 + sum of all ledger entries (never hardcoded)
    function calculateMemberBalance(state, memberId) {
      const member = getMember(state, memberId);
      if (!member) return 0;
      const ledgerSum = state.transactions
        .filter((tx) => tx.memberId === memberId)
        .reduce((sum, tx) => sum + tx.amount, 0);
      return member.startingCredits + ledgerSum;
    }

    function getWalletSummary(state, memberId) {
      const txs = state.transactions.filter((tx) => tx.memberId === memberId);
      const earned = txs
        .filter((tx) => tx.type === "Earning")
        .reduce((sum, tx) => sum + tx.amount, 0);
      const spent = txs
        .filter((tx) => tx.type === "Booking")
        .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
      const refunded = txs
        .filter((tx) => tx.type === "Refund")
        .reduce((sum, tx) => sum + tx.amount, 0);
      const heldEscrow = state.escrow
        .filter((e) => {
          if (e.status !== "held") return false;
          const bk = getBooking(state, e.bookingId);
          return bk && bk.learnerId === memberId;
        })
        .reduce((sum, e) => sum + e.amount, 0);

      return {
        balance: calculateMemberBalance(state, memberId),
        earned,
        spent,
        refunded,
        transactionCount: txs.length,
        heldEscrow
      };
    }

    function getAccountingAudit(state) {
      const totalStarting = state.members.reduce((sum, m) => sum + m.startingCredits, 0);
      const totalMemberBalances = state.members.reduce(
        (sum, m) => sum + calculateMemberBalance(state, m.id),
        0
      );
      const totalHeldEscrow = state.escrow
        .filter((e) => e.status === "held")
        .reduce((sum, e) => sum + e.amount, 0);
      const totalReserve = state.reserve.reduce((sum, r) => sum + r.amount, 0);
      const conservedTotal = totalMemberBalances + totalHeldEscrow + totalReserve;

      return {
        totalStarting,
        totalMemberBalances,
        totalHeldEscrow,
        totalReserve,
        conservedTotal,
        isBalanced: conservedTotal === totalStarting
      };
    }

    function isSlotOccupied(state, offerId, slotIso) {
      const targetMs = new Date(slotIso).getTime();
      return state.bookings.some(
        (b) =>
          b.offerId === offerId &&
          b.status === "Booked" &&
          new Date(b.slot).getTime() === targetMs
      );
    }

    function isSlotAvailable(state, offer, slotIso, nowMs = Date.now()) {
      if (!offer || !Array.isArray(offer.slots)) return false;
      const targetMs = new Date(slotIso).getTime();
      if (!Number.isFinite(targetMs)) return false;
      const belongsToOffer = offer.slots.some((s) => new Date(s).getTime() === targetMs);
      if (!belongsToOffer) return false;
      if (targetMs <= nowMs) return false;
      return !isSlotOccupied(state, offer.id, slotIso);
    }

    function getFutureAvailableSlots(state, offer, nowMs = Date.now()) {
      if (!offer || !Array.isArray(offer.slots)) return [];
      return offer.slots
        .filter((slotIso) => isSlotAvailable(state, offer, slotIso, nowMs))
        .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    }

    function getActiveLearnerBookings(state, learnerId) {
      return state.bookings.filter(
        (b) => b.learnerId === learnerId && b.status === "Booked"
      );
    }

    function hasOverlappingSession(state, learnerId, candidateSlotIso, candidateDurationMins) {
      const startA = new Date(candidateSlotIso).getTime();
      const endA = startA + candidateDurationMins * 60000;
      const active = getActiveLearnerBookings(state, learnerId);

      for (const booking of active) {
        const offer = getOffer(state, booking.offerId);
        const durB = offer ? offer.duration : 60;
        const startB = new Date(booking.slot).getTime();
        const endB = startB + durB * 60000;
        if (startA < endB && startB < endA) {
          return { overlaps: true, conflictBooking: booking, conflictOffer: offer };
        }
      }
      return { overlaps: false, conflictBooking: null, conflictOffer: null };
    }

    function generateBookingId(state, nowMs = Date.now()) {
      const year = new Date(nowMs).getFullYear();
      const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
      for (let attempt = 0; attempt < 50; attempt++) {
        const c1 = letters[Math.floor(Math.random() * letters.length)];
        const c2 = letters[Math.floor(Math.random() * letters.length)];
        const digits = String(Math.floor(10000 + Math.random() * 90000));
        const candidate = `SS-${year}-${c1}${c2}${digits}`;
        if (!state.bookings.some((b) => b.id === candidate)) {
          return candidate;
        }
      }
      return `SS-${year}-SX${String(nowMs).slice(-5)}`;
    }

    function generateTransactionId(state, nowMs = Date.now()) {
      const year = new Date(nowMs).getFullYear();
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      for (let attempt = 0; attempt < 50; attempt++) {
        let suffix = "";
        for (let i = 0; i < 6; i++) {
          suffix += chars[Math.floor(Math.random() * chars.length)];
        }
        const candidate = `TX-${year}-${suffix}`;
        if (!state.transactions.some((t) => t.id === candidate)) {
          return candidate;
        }
      }
      return `TX-${year}-${String(nowMs).slice(-6)}`;
    }

    function validateBooking(state, { offerId, learnerId, slotIso, nowMs = Date.now() }) {
      const offer = getOffer(state, offerId);
      const learner = getMember(state, learnerId);

      if (!offer || !learner) {
        return { valid: false, error: "Selected offer or member could not be found." };
      }
      if (offer.mentorId === learnerId) {
        return { valid: false, error: "You cannot book your own skill offer." };
      }
      if (!slotIso) {
        return { valid: false, error: "Please select an available time slot." };
      }

      const slotMs = new Date(slotIso).getTime();
      if (!Number.isFinite(slotMs) || !offer.slots.some((s) => new Date(s).getTime() === slotMs)) {
        return { valid: false, error: "The selected slot does not belong to this offer." };
      }
      if (slotMs <= nowMs) {
        return { valid: false, error: "Cannot book a past time slot. Please choose a future slot." };
      }
      if (isSlotOccupied(state, offer.id, slotIso)) {
        return { valid: false, error: "Sorry, this slot has already been booked." };
      }

      const balance = calculateMemberBalance(state, learnerId);
      if (balance < offer.cost) {
        return {
          valid: false,
          error: `Not enough credits. Your balance is ${balance} credit${balance === 1 ? "" : "s"}, but this session costs ${offer.cost} credit${offer.cost === 1 ? "" : "s"}.`
        };
      }

      const activeBookings = getActiveLearnerBookings(state, learnerId);
      if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
        return {
          valid: false,
          error: "Booking limit reached. Complete or cancel an existing session first."
        };
      }

      const overlapCheck = hasOverlappingSession(state, learnerId, slotIso, offer.duration);
      if (overlapCheck.overlaps) {
        const conflictTitle = overlapCheck.conflictOffer ? overlapCheck.conflictOffer.title : overlapCheck.conflictBooking.id;
        return {
          valid: false,
          error: `This session overlaps with another booking (${conflictTitle}).`
        };
      }

      return { valid: true, error: null };
    }

    function createBooking(state, { offerId, learnerId, slotIso, nowMs = Date.now() }) {
      const check = validateBooking(state, { offerId, learnerId, slotIso, nowMs });
      if (!check.valid) {
        return { ok: false, error: check.error };
      }

      const offer = getOffer(state, offerId);
      const mentor = getMember(state, offer.mentorId);
      const bookingId = generateBookingId(state, nowMs);
      const txId = generateTransactionId(state, nowMs);
      const nowIso = new Date(nowMs).toISOString();

      const booking = {
        id: bookingId,
        offerId: offer.id,
        learnerId,
        slot: new Date(slotIso).toISOString(),
        status: "Booked",
        createdAt: nowIso,
        completedAt: null,
        cancelledAt: null,
        refundAmount: 0,
        rating: null
      };

      const transaction = {
        id: txId,
        memberId: learnerId,
        type: "Booking",
        amount: -offer.cost,
        sessionId: bookingId,
        date: nowIso,
        description: `${offer.title} with ${mentor ? mentor.name : "Mentor"}`
      };

      const escrowEntry = {
        bookingId,
        amount: offer.cost,
        status: "held"
      };

      state.bookings.push(booking);
      state.transactions.push(transaction);
      state.escrow.push(escrowEntry);

      return {
        ok: true,
        booking,
        transaction,
        remainingBalance: calculateMemberBalance(state, learnerId)
      };
    }

    function calculateCancellationRefund(cost, slotIso, nowMs = Date.now()) {
      const slotMs = new Date(slotIso).getTime();
      const diffMs = slotMs - nowMs;
      const isEarly = diffMs >= TWO_HOURS_MS;
      const refundAmount = isEarly ? cost : Math.floor(cost * 0.5);
      const retainedAmount = cost - refundAmount;
      return {
        isEarly,
        refundAmount,
        retainedAmount,
        hoursRemaining: diffMs / 3600000
      };
    }

    function cancelBooking(state, { bookingId, actorId, nowMs = Date.now() }) {
      const booking = getBooking(state, bookingId);
      if (!booking) {
        return { ok: false, error: "Booking not found." };
      }
      if (booking.learnerId !== actorId) {
        return { ok: false, error: "Only the learner who booked this session can cancel it." };
      }
      if (booking.status !== "Booked") {
        return { ok: false, error: `Cannot cancel a session that is already ${booking.status}.` };
      }

      const offer = getOffer(state, booking.offerId);
      const cost = offer ? offer.cost : 0;
      const escrowEntry = state.escrow.find((e) => e.bookingId === booking.id && e.status === "held");
      if (!escrowEntry || escrowEntry.amount !== cost) {
        return { ok: false, error: "Escrow record is missing or already settled for this booking." };
      }

      const policy = calculateCancellationRefund(cost, booking.slot, nowMs);
      const nowIso = new Date(nowMs).toISOString();

      booking.status = "Cancelled";
      booking.cancelledAt = nowIso;
      booking.refundAmount = policy.refundAmount;

      escrowEntry.status = "settled_cancelled";

      const txId = generateTransactionId(state, nowMs);
      const refundTx = {
        id: txId,
        memberId: booking.learnerId,
        type: "Refund",
        amount: policy.refundAmount,
        sessionId: booking.id,
        date: nowIso,
        description: `${policy.isEarly ? "Early" : "Late"} cancellation refund: ${offer ? offer.title : booking.id}`
      };
      state.transactions.push(refundTx);

      if (policy.retainedAmount > 0) {
        state.reserve.push({
          id: `RSV-${booking.id}`,
          bookingId: booking.id,
          amount: policy.retainedAmount,
          date: nowIso,
          reason: `Late cancellation retention (${offer ? offer.title : booking.id})`
        });
      }

      return {
        ok: true,
        booking,
        refundTx,
        policy,
        newBalance: calculateMemberBalance(state, booking.learnerId)
      };
    }

    function validateCompleteSession(state, { bookingId, mentorId, nowMs = Date.now() }) {
      const booking = getBooking(state, bookingId);
      if (!booking) {
        return { valid: false, error: "Booking not found." };
      }
      const offer = getOffer(state, booking.offerId);
      if (!offer || offer.mentorId !== mentorId) {
        return { valid: false, error: "You can only complete bookings belonging to your own offers." };
      }
      if (booking.status === "Cancelled") {
        return { valid: false, error: "Cancelled sessions cannot be marked as Completed." };
      }
      if (booking.status === "Completed") {
        return { valid: false, error: "This session has already been completed." };
      }
      if (booking.status !== "Booked") {
        return { valid: false, error: "Only Booked sessions can be completed." };
      }

      const startMs = new Date(booking.slot).getTime();
      if (nowMs < startMs) {
        return {
          valid: false,
          error: `Cannot complete session before its scheduled start time (${new Date(startMs).toLocaleString()}).`
        };
      }

      const hasExistingEarning = state.transactions.some(
        (tx) => tx.sessionId === booking.id && tx.type === "Earning"
      );
      if (hasExistingEarning) {
        return { valid: false, error: "Earnings for this booking have already been credited." };
      }

      const escrowEntry = state.escrow.find((e) => e.bookingId === booking.id && e.status === "held");
      if (!escrowEntry) {
        return { valid: false, error: "No held escrow found for this booking." };
      }

      return { valid: true, error: null, offer, booking, escrowEntry };
    }

    function completeSession(state, { bookingId, mentorId, nowMs = Date.now() }) {
      const check = validateCompleteSession(state, { bookingId, mentorId, nowMs });
      if (!check.valid) {
        return { ok: false, error: check.error };
      }

      const { offer, booking, escrowEntry } = check;
      const learner = getMember(state, booking.learnerId);
      const nowIso = new Date(nowMs).toISOString();

      booking.status = "Completed";
      booking.completedAt = nowIso;
      escrowEntry.status = "released";

      const txId = generateTransactionId(state, nowMs);
      const earningTx = {
        id: txId,
        memberId: mentorId,
        type: "Earning",
        amount: offer.cost,
        sessionId: booking.id,
        date: nowIso,
        description: `Taught "${offer.title}" to ${learner ? learner.name : "Learner"}`
      };
      state.transactions.push(earningTx);

      return {
        ok: true,
        booking,
        earningTx,
        earnedAmount: offer.cost,
        mentorBalance: calculateMemberBalance(state, mentorId)
      };
    }

    function submitRating(state, { bookingId, learnerId, stars, nowMs = Date.now() }) {
      const booking = getBooking(state, bookingId);
      if (!booking) {
        return { ok: false, error: "Booking not found." };
      }
      if (booking.learnerId !== learnerId) {
        return { ok: false, error: "Only the learner who attended can rate this session." };
      }
      if (booking.status !== "Completed") {
        return { ok: false, error: "Only Completed sessions can be rated." };
      }
      if (booking.rating !== null && booking.rating !== undefined) {
        return { ok: false, error: "This session has already been rated and cannot be changed." };
      }

      const numericStars = Number(stars);
      if (!Number.isInteger(numericStars) || numericStars < 1 || numericStars > 5) {
        return { ok: false, error: "Please select a rating between 1 and 5 stars." };
      }

      const offer = getOffer(state, booking.offerId);
      if (!offer) {
        return { ok: false, error: "Associated offer not found." };
      }

      booking.rating = numericStars;
      const prevCount = Number(offer.ratingCount) || 0;
      const prevSum = Number.isFinite(offer.ratingSum)
        ? offer.ratingSum
        : (Number(offer.rating) || 0) * prevCount;

      const newCount = prevCount + 1;
      const newSum = prevSum + numericStars;
      offer.ratingCount = newCount;
      offer.ratingSum = Number(newSum.toFixed(4));
      offer.rating = Number((newSum / newCount).toFixed(2));

      return {
        ok: true,
        booking,
        offer,
        ratedAt: new Date(nowMs).toISOString()
      };
    }

    function validateOfferInput(input, nowMs = Date.now()) {
      const title = (input.title || "").trim();
      const description = (input.description || "").trim();
      const category = input.category;
      const level = input.level;
      const duration = Number(input.duration);
      const cost = Number(input.cost);
      const slots = Array.isArray(input.slots) ? input.slots : [];

      if (!title) {
        return { valid: false, error: "Offer title cannot be empty." };
      }
      if (title.length < 4 || !/[a-zA-Z]{2,}/.test(title)) {
        return { valid: false, error: "Please enter a meaningful offer title (at least 4 characters)." };
      }
      if (!CATEGORIES.includes(category)) {
        return { valid: false, error: "Please select a valid category." };
      }
      if (!LEVELS.includes(level)) {
        return { valid: false, error: "Please select a valid skill level." };
      }
      if (!DURATIONS.includes(duration)) {
        return { valid: false, error: "Session duration must be 30 or 60 minutes." };
      }
      if (!Number.isInteger(cost) || cost < 1 || cost > 5) {
        return { valid: false, error: "Credit cost must be a whole number between 1 and 5." };
      }
      if (description.length < 10) {
        return { valid: false, error: "Please add a concise description (at least 10 characters)." };
      }
      if (slots.length === 0) {
        return { valid: false, error: "At least one future time slot is mandatory." };
      }

      const seenMs = new Set();
      const normalizedSlots = [];
      for (const rawSlot of slots) {
        const ms = new Date(rawSlot).getTime();
        if (!Number.isFinite(ms)) {
          return { valid: false, error: "One or more time slots have an invalid date/time." };
        }
        if (ms <= nowMs) {
          return { valid: false, error: "All time slots must be in the future." };
        }
        if (ms > nowMs + SEVEN_DAYS_MS) {
          return { valid: false, error: "All time slots must fall within the next 7 days." };
        }
        if (seenMs.has(ms)) {
          return { valid: false, error: "Duplicate time slots are not allowed." };
        }
        seenMs.add(ms);
        normalizedSlots.push(new Date(ms).toISOString());
      }

      normalizedSlots.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
      return {
        valid: true,
        error: null,
        normalized: {
          title,
          category,
          level,
          duration,
          cost,
          description,
          slots: normalizedSlots
        }
      };
    }

    function createOffer(state, input, nowMs = Date.now()) {
      const check = validateOfferInput(input, nowMs);
      if (!check.valid) {
        return { ok: false, error: check.error };
      }

      const mentor = getMember(state, input.mentorId);
      if (!mentor) {
        return { ok: false, error: "Mentor account not found." };
      }

      const id = `off-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`;
      const newOffer = {
        id,
        title: check.normalized.title,
        mentorId: mentor.id,
        category: check.normalized.category,
        level: check.normalized.level,
        duration: check.normalized.duration,
        cost: check.normalized.cost,
        rating: 0,
        ratingCount: 0,
        ratingSum: 0,
        featured: false,
        description: check.normalized.description,
        slots: check.normalized.slots,
        createdAt: new Date(nowMs).toISOString()
      };

      state.offers.unshift(newOffer);
      return { ok: true, offer: newOffer };
    }

    return {
      getMember,
      getOffer,
      getBooking,
      calculateMemberBalance,
      getWalletSummary,
      getAccountingAudit,
      isSlotOccupied,
      isSlotAvailable,
      getFutureAvailableSlots,
      getActiveLearnerBookings,
      hasOverlappingSession,
      validateBooking,
      createBooking,
      calculateCancellationRefund,
      cancelBooking,
      validateCompleteSession,
      completeSession,
      submitRating,
      validateOfferInput,
      createOffer
    };
  })();

  /* =========================================================================
   * SECTION 3: LOCALSTORAGE PERSISTENCE & VALIDATION
   * ========================================================================= */
  function isValidStateShape(data) {
    if (!data || typeof data !== "object") return false;
    if (!Array.isArray(data.members) || data.members.length !== 6) return false;
    if (!Array.isArray(data.offers)) return false;
    if (!Array.isArray(data.bookings)) return false;
    if (!Array.isArray(data.transactions)) return false;
    if (!Array.isArray(data.escrow)) return false;
    if (!Array.isArray(data.reserve)) return false;
    if (!data.members.some((m) => m.id === data.activeMemberId)) return false;

    const audit = BusinessRules.getAccountingAudit(data);
    if (!audit.isBalanced) return false;

    return true;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createInitialState();
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.notifications)) {
        parsed.notifications = [];
      }
      if (!isValidStateShape(parsed)) {
        const fallback = createInitialState();
        saveState(fallback);
        return fallback;
      }
      return parsed;
    } catch (err) {
      const fallback = createInitialState();
      saveState(fallback);
      return fallback;
    }
  }

  function saveState(nextState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      console.error("Failed to save SkillSwap state:", err);
    }
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return { darkMode: false, compactMode: false };
      const parsed = JSON.parse(raw);
      return {
        darkMode: Boolean(parsed.darkMode),
        compactMode: Boolean(parsed.compactMode)
      };
    } catch {
      return { darkMode: false, compactMode: false };
    }
  }

  function savePrefs(nextPrefs) {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(nextPrefs));
    } catch {
      // Ignore storage quota errors for prefs
    }
  }

  /* =========================================================================
   * SECTION 4: APPLICATION UI STATE & HELPERS
   * ========================================================================= */
  let state = loadState();
  let prefs = loadPrefs();
  let activeView = "home";
  let walletFilter = "all";
  let sessionsStatusFilter = "all";
  let sessionsSubView = "list";
  let pendingNewOfferSlots = [];
  let activeBookingModalOfferId = null;
  let selectedBookingSlotIso = null;
  let showUnavailableModalSlots = false;
  let pendingConfirmCallback = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }

  function formatTime(iso) {
    const d = new Date(iso);
    return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function initials(name) {
    return (name || "?").slice(0, 2).toUpperCase();
  }

  function renderStarsText(rating, count) {
    if (!count) return "New (0 ratings)";
    return `★ ${Number(rating).toFixed(1)} (${count})`;
  }

  function formatCountdown(targetIso, nowMs = Date.now()) {
    const diff = new Date(targetIso).getTime() - nowMs;
    if (diff <= 0) return "Ready to complete";
    const totalMins = Math.ceil(diff / 60000);
    if (totalMins < 60) return `Starts in ${totalMins}m`;
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    if (hrs < 24) return `Starts in ${hrs}h ${mins}m`;
    const days = Math.floor(hrs / 24);
    return `Starts in ${days}d ${hrs % 24}h`;
  }

  function pushNotification(title, detail, tone = "info") {
    const entry = {
      id: `ntf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      detail,
      tone,
      date: new Date().toISOString()
    };
    state.notifications.unshift(entry);
    if (state.notifications.length > 25) {
      state.notifications = state.notifications.slice(0, 25);
    }
    saveState(state);
    showToast(title, detail, tone);
    renderNotifications();
  }

  function showToast(title, detail, tone = "info") {
    const stack = document.getElementById("toast-stack");
    const el = document.createElement("div");
    el.className = `toast ${tone === "error" ? "error" : tone === "success" ? "success" : ""}`;
    el.innerHTML = `
      <div>
        <strong style="display:block;font-size:0.86rem;">${esc(title)}</strong>
        <span class="text-muted" style="font-size:0.8rem;">${esc(detail)}</span>
      </div>
      <button type="button" style="border:none;background:none;font-weight:800;color:var(--muted);padding:0 4px;" aria-label="Dismiss">&times;</button>
    `;
    el.querySelector("button").addEventListener("click", () => el.remove());
    stack.appendChild(el);
    setTimeout(() => {
      if (el.isConnected) el.remove();
    }, 4800);
  }

  function openModal(id) {
    document.getElementById(id).classList.add("open");
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }

  function openConfirmDialog({ title, html, confirmLabel = "Confirm", onConfirm }) {
    document.getElementById("confirm-modal-title").textContent = title;
    document.getElementById("confirm-modal-body").innerHTML = html;
    const okBtn = document.getElementById("confirm-modal-ok");
    okBtn.textContent = confirmLabel;
    pendingConfirmCallback = onConfirm;
    openModal("confirm-modal");
  }

  function applyPreferences() {
    document.body.classList.toggle("dark-mode", prefs.darkMode);
    document.body.classList.toggle("compact-mode", prefs.compactMode);
    const darkChk = document.getElementById("setting-dark-mode");
    const compactChk = document.getElementById("setting-compact-mode");
    if (darkChk) darkChk.checked = prefs.darkMode;
    if (compactChk) compactChk.checked = prefs.compactMode;

    const themeIcon = document.getElementById("theme-icon");
    if (themeIcon) {
      themeIcon.innerHTML = prefs.darkMode
        ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
  }

  function navigateTo(view) {
    activeView = view;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${view}`);
    });
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-btn")) {
        btn.classList.toggle("active", btn.dataset.nav === view);
      }
    });
    document.getElementById("mobile-drawer").classList.remove("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================================
   * SECTION 5: RENDERERS FOR ALL MODULES
   * ========================================================================= */
  function renderHeader() {
    const activeMember = BusinessRules.getMember(state, state.activeMemberId) || state.members[0];
    const select = document.getElementById("member-switcher");
    select.innerHTML = state.members
      .map((m) => `<option value="${esc(m.id)}" ${m.id === activeMember.id ? "selected" : ""}>${esc(m.name)}</option>`)
      .join("");

    const balance = BusinessRules.calculateMemberBalance(state, activeMember.id);
    document.getElementById("header-credit-pill").textContent = `${balance} cr`;

    const activeLearnerCount = BusinessRules.getActiveLearnerBookings(state, activeMember.id).length;
    const sessionsBadge = document.getElementById("nav-sessions-badge");
    sessionsBadge.textContent = String(activeLearnerCount);
    sessionsBadge.hidden = activeLearnerCount === 0;

    const mentorPendingCount = state.bookings.filter((b) => {
      if (b.status !== "Booked") return false;
      const off = BusinessRules.getOffer(state, b.offerId);
      return off && off.mentorId === activeMember.id;
    }).length;
    const mentorBadge = document.getElementById("nav-mentor-badge");
    mentorBadge.textContent = String(mentorPendingCount);
    mentorBadge.hidden = mentorPendingCount === 0;
  }

  function renderNotifications() {
    const dot = document.getElementById("notif-dot");
    const list = document.getElementById("notif-list");
    dot.classList.toggle("visible", state.notifications.length > 0);

    if (state.notifications.length === 0) {
      list.innerHTML = `<div class="text-muted" style="font-size:0.82rem;padding:12px 4px;text-align:center;">No actions recorded yet. Book, complete, cancel, or rate a session to see live notifications.</div>`;
      return;
    }

    list.innerHTML = state.notifications
      .map(
        (n) => `
        <div style="padding:9px;border-radius:8px;background:var(--surface-subtle);border:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;gap:8px;font-size:0.8rem;">
            <strong>${esc(n.title)}</strong>
            <span class="text-muted" style="font-size:0.72rem;">${esc(formatTime(n.date))}</span>
          </div>
          <div class="text-muted" style="font-size:0.78rem;margin-top:2px;">${esc(n.detail)}</div>
        </div>
      `
      )
      .join("");
  }

  function getMentorLeaderboardData() {
    return state.members
      .map((m) => {
        const mentorOffers = state.offers.filter((o) => o.mentorId === m.id);
        const offerIds = new Set(mentorOffers.map((o) => o.id));
        const completedTeaching = state.bookings.filter(
          (b) => offerIds.has(b.offerId) && b.status === "Completed"
        ).length;
        const totalEarned = state.transactions
          .filter((tx) => tx.memberId === m.id && tx.type === "Earning")
          .reduce((sum, tx) => sum + tx.amount, 0);

        const totalRatings = mentorOffers.reduce((s, o) => s + (o.ratingCount || 0), 0);
        const totalRatingScore = mentorOffers.reduce(
          (s, o) => s + (Number.isFinite(o.ratingSum) ? o.ratingSum : (o.rating || 0) * (o.ratingCount || 0)),
          0
        );
        const avgRating = totalRatings > 0 ? totalRatingScore / totalRatings : 0;

        return {
          member: m,
          offersCount: mentorOffers.length,
          completedTeaching,
          totalEarned,
          avgRating,
          totalRatings
        };
      })
      .sort((a, b) => {
        if (b.completedTeaching !== a.completedTeaching) return b.completedTeaching - a.completedTeaching;
        if (b.totalEarned !== a.totalEarned) return b.totalEarned - a.totalEarned;
        return b.avgRating - a.avgRating;
      });
  }

  function renderLeaderboardHTML() {
    const rows = getMentorLeaderboardData();
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Mentor</th>
              <th>Focus</th>
              <th>Published Offers</th>
              <th>Completed Sessions</th>
              <th>Avg Rating</th>
              <th>Credits Earned</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row, idx) => `
              <tr>
                <td><span class="badge ${idx === 0 ? "badge-coral" : idx < 3 ? "badge-teal" : "badge-neutral"}">#${idx + 1}</span></td>
                <td>
                  <div class="mentor-chip">
                    <span class="avatar">${esc(initials(row.member.name))}</span>
                    <span>${esc(row.member.name)}${row.member.id === state.activeMemberId ? ' <span class="badge badge-neutral">You</span>' : ""}</span>
                  </div>
                </td>
                <td class="text-muted">${esc(row.member.focus)}</td>
                <td>${row.offersCount}</td>
                <td><strong>${row.completedTeaching}</strong></td>
                <td>${row.totalRatings > 0 ? `★ ${row.avgRating.toFixed(2)} (${row.totalRatings})` : "—"}</td>
                <td><span class="mono text-success"><strong>+${row.totalEarned} cr</strong></span></td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderHome() {
    const nowMs = Date.now();
    const activeMember = BusinessRules.getMember(state, state.activeMemberId);
    const summary = BusinessRules.getWalletSummary(state, activeMember.id);
    const activeBookingsCount = BusinessRules.getActiveLearnerBookings(state, activeMember.id).length;

    const memberOfferIds = new Set(
      state.offers.filter((o) => o.mentorId === activeMember.id).map((o) => o.id)
    );
    const completedAsLearner = state.bookings.filter(
      (b) => b.learnerId === activeMember.id && b.status === "Completed"
    ).length;
    const completedAsMentor = state.bookings.filter(
      (b) => memberOfferIds.has(b.offerId) && b.status === "Completed"
    ).length;
    const totalCompleted = completedAsLearner + completedAsMentor;

    const openOffersCount = state.offers.filter(
      (o) => BusinessRules.getFutureAvailableSlots(state, o, nowMs).length > 0
    ).length;
    const activeLearnersCount = new Set(
      state.bookings.filter((b) => b.status === "Booked").map((b) => b.learnerId)
    ).size;

    document.getElementById("home-member-card").innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
        <span class="avatar avatar-lg">${esc(initials(activeMember.name))}</span>
        <div>
          <div style="font-size:1.05rem;font-weight:800;">${esc(activeMember.name)}</div>
          <div class="text-muted" style="font-size:0.82rem;">${esc(activeMember.focus)}</div>
        </div>
      </div>
      <p class="text-muted" style="margin:0;font-size:0.83rem;">${esc(activeMember.bio)}</p>
    `;

    document.getElementById("home-stats-grid").innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Available Skills</div>
        <div class="stat-value" style="color:var(--primary);">${openOffersCount}</div>
        <div class="stat-hint">${state.offers.length} total peer courses</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Active Learners</div>
        <div class="stat-value">${activeLearnersCount} / ${state.members.length}</div>
        <div class="stat-hint">${activeBookingsCount} of ${MAX_ACTIVE_BOOKINGS} bookings for ${esc(activeMember.name)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Credit Balance</div>
        <div class="stat-value" style="color:var(--primary);">${summary.balance} cr</div>
        <div class="stat-hint">${summary.heldEscrow} cr held in escrow</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Completed Sessions</div>
        <div class="stat-value">${totalCompleted}</div>
        <div class="stat-hint">${completedAsLearner} learned &bull; ${completedAsMentor} taught</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Current Member</div>
        <div class="stat-value" style="font-size:1.3rem;">${esc(activeMember.name)}</div>
        <div class="stat-hint">${memberOfferIds.size} published offer${memberOfferIds.size === 1 ? "" : "s"}</div>
      </div>
    `;

    const featured = [...state.offers]
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating)
      .slice(0, 3);

    document.getElementById("home-featured-list").innerHTML = featured
      .map((o) => {
        const mentor = BusinessRules.getMember(state, o.mentorId);
        const openSlots = BusinessRules.getFutureAvailableSlots(state, o, nowMs).length;
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:var(--radius-sm);background:var(--surface-subtle);border:1px solid var(--border);">
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(o.title)}</div>
              <div class="text-muted" style="font-size:0.78rem;">
                ${esc(mentor ? mentor.name : "")} &bull; ${o.duration} min &bull; ${renderStarsText(o.rating, o.ratingCount)} &bull; ${openSlots} open
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-open-book="${esc(o.id)}" ${o.mentorId === activeMember.id || openSlots === 0 ? "disabled" : ""}>
              ${o.mentorId === activeMember.id ? "Yours" : openSlots === 0 ? "Full" : `${o.cost} cr`}
            </button>
          </div>
        `;
      })
      .join("");
  }

  function renderMarketplace() {
    const nowMs = Date.now();
    const catSelect = document.getElementById("mkt-category");
    const currentCat = catSelect.value || "all";
    catSelect.innerHTML = `<option value="all">All Categories</option>` +
      CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    catSelect.value = currentCat;

    const query = (document.getElementById("mkt-search").value || "").trim().toLowerCase();
    const category = catSelect.value;
    const level = document.getElementById("mkt-level").value;
    const sortBy = document.getElementById("mkt-sort").value;

    // Smart Recommendations (never interferes with search/filter/sort)
    const learnerBookedCatCounts = {};
    state.bookings
      .filter((b) => b.learnerId === state.activeMemberId)
      .forEach((b) => {
        const o = BusinessRules.getOffer(state, b.offerId);
        if (o) {
          learnerBookedCatCounts[o.category] = (learnerBookedCatCounts[o.category] || 0) + 1;
        }
      });

    const recs = state.offers
      .filter(
        (o) =>
          o.mentorId !== state.activeMemberId &&
          BusinessRules.getFutureAvailableSlots(state, o, nowMs).length > 0
      )
      .sort((a, b) => {
        const catAffinityDiff = (learnerBookedCatCounts[b.category] || 0) - (learnerBookedCatCounts[a.category] || 0);
        if (catAffinityDiff !== 0) return catAffinityDiff;
        return b.rating - a.rating;
      })
      .slice(0, 3);

    const hasHistory = Object.keys(learnerBookedCatCounts).length > 0;
    const recContainer = document.getElementById("marketplace-recommendations");
    if (recs.length > 0) {
      recContainer.hidden = false;
      recContainer.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div>
            <strong style="font-size:0.95rem;">Recommended for You</strong>
            <span class="text-muted" style="font-size:0.82rem;margin-left:8px;">
              ${hasHistory ? "Based on your previously booked categories" : "Top-rated open sessions from peers"}
            </span>
          </div>
          <span class="badge badge-coral">Smart Picks</span>
        </div>
        <div class="rec-list">
          ${recs
            .map((o) => {
              const m = BusinessRules.getMember(state, o.mentorId);
              return `
              <div class="rec-mini">
                <div>
                  <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:4px;">
                    <span class="badge badge-teal">${esc(o.category)}</span>
                    <span class="mono" style="font-weight:700;font-size:0.8rem;">${o.cost} cr</span>
                  </div>
                  <div style="font-weight:700;font-size:0.88rem;">${esc(o.title)}</div>
                  <div class="text-muted" style="font-size:0.78rem;">by ${esc(m ? m.name : "")} &bull; ${renderStarsText(o.rating, o.ratingCount)}</div>
                </div>
                <button type="button" class="btn btn-outline btn-sm" data-open-book="${esc(o.id)}">Quick Book</button>
              </div>
            `;
            })
            .join("")}
        </div>
      `;
    } else {
      recContainer.hidden = true;
    }

    // Filter & Sort Main Offers
    let filtered = state.offers.filter((o) => {
      const mentor = BusinessRules.getMember(state, o.mentorId);
      const mentorName = mentor ? mentor.name.toLowerCase() : "";
      const matchesQuery =
        !query ||
        o.title.toLowerCase().includes(query) ||
        mentorName.includes(query);
      const matchesCat = category === "all" || o.category === category;
      const matchesLevel = level === "all" || o.level === level;
      return matchesQuery && matchesCat && matchesLevel;
    });

    filtered.sort((a, b) => {
      if (sortBy === "cost-asc") return a.cost - b.cost || b.rating - a.rating;
      if (sortBy === "cost-desc") return b.cost - a.cost || b.rating - a.rating;
      if (sortBy === "rating-desc") return b.rating - a.rating || b.ratingCount - a.ratingCount;
      // Recommended: featured + open availability + rating + recency
      const aOpen = BusinessRules.getFutureAvailableSlots(state, a, nowMs).length > 0 ? 1 : 0;
      const bOpen = BusinessRules.getFutureAvailableSlots(state, b, nowMs).length > 0 ? 1 : 0;
      if (bOpen !== aOpen) return bOpen - aOpen;
      const scoreA = (a.featured ? 2 : 0) + a.rating;
      const scoreB = (b.featured ? 2 : 0) + b.rating;
      return scoreB - scoreA;
    });

    document.getElementById("marketplace-count-badge").textContent = `${filtered.length} Offer${filtered.length === 1 ? "" : "s"}`;

    const grid = document.getElementById("marketplace-grid");
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching skill offers found</h3>
          <p>Try clearing your search query or adjusting the category and level filters.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered
        .map((o) => {
          const mentor = BusinessRules.getMember(state, o.mentorId);
          const openSlots = BusinessRules.getFutureAvailableSlots(state, o, nowMs).length;
          const isOwn = o.mentorId === state.activeMemberId;
          const isFull = openSlots === 0;
          const isNew = nowMs - new Date(o.createdAt).getTime() < 24 * 3600000;

          let btnHtml = `<button type="button" class="btn btn-primary btn-sm" data-open-book="${esc(o.id)}">Book Session</button>`;
          if (isOwn) {
            btnHtml = `<button type="button" class="btn btn-outline btn-sm" disabled>Your Offer</button>`;
          } else if (isFull) {
            btnHtml = `<button type="button" class="btn btn-outline btn-sm" disabled>Fully Booked</button>`;
          }

          return `
            <article class="card card-hover offer-card">
              <div>
                <div class="offer-top-meta">
                  <div class="offer-badges">
                    <span class="badge badge-teal">${esc(o.category)}</span>
                    <span class="badge badge-neutral">${esc(o.level)}</span>
                    ${o.featured ? '<span class="badge badge-coral">Featured</span>' : ""}
                    ${isNew ? '<span class="badge badge-success">New</span>' : ""}
                  </div>
                  <span class="offer-cost">${o.cost} cr</span>
                </div>
                <h3 class="offer-title">${esc(o.title)}</h3>
                <p class="offer-desc">${esc(o.description)}</p>
              </div>

              <div style="display:flex;flex-direction:column;gap:12px;">
                <div class="mentor-row">
                  <div class="mentor-chip">
                    <span class="avatar">${esc(initials(mentor ? mentor.name : "?"))}</span>
                    <span>${esc(mentor ? mentor.name : "Unknown")}</span>
                  </div>
                  <span style="font-weight:600;color:var(--text);">${esc(renderStarsText(o.rating, o.ratingCount))}</span>
                </div>

                <div class="offer-footer">
                  <div class="offer-specs">
                    <span>Duration: <strong>${o.duration} min</strong></span>
                    <span>${isFull ? '<strong class="text-danger">Fully Booked</strong>' : `<strong>${openSlots}</strong> open slot${openSlots === 1 ? "" : "s"}`}</span>
                  </div>
                  ${btnHtml}
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    document.getElementById("marketplace-leaderboard").innerHTML = renderLeaderboardHTML();
  }

  function renderWallet() {
    const activeMember = BusinessRules.getMember(state, state.activeMemberId);
    const summary = BusinessRules.getWalletSummary(state, activeMember.id);
    const audit = BusinessRules.getAccountingAudit(state);

    document.getElementById("wallet-summary-grid").innerHTML = `
      <div class="wallet-balance-card">
        <div>
          <div class="stat-label">Available Credits &bull; ${esc(activeMember.name)}</div>
          <div class="stat-value" style="font-size:2.35rem;margin-top:8px;">${summary.balance} cr</div>
          <div style="font-size:0.84rem;opacity:0.86;margin-top:6px;">
            10 starting credits + net ledger &bull; ${summary.heldEscrow} cr in active escrow
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" style="background:#FFFFFF;color:#4C1D95;" data-nav="marketplace">Explore Skills</button>
          <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#FFFFFF;border-color:rgba(255,255,255,0.28);" data-nav="mentor">Earn Credits</button>
        </div>
      </div>

      <div class="wallet-kpi-grid">
        <div class="stat-card">
          <div class="stat-label">Total Earned</div>
          <div class="stat-value text-success">+${summary.earned} cr</div>
          <div class="stat-hint">From completed teaching</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Spent</div>
          <div class="stat-value ${summary.spent > 0 ? "text-danger" : ""}">${summary.spent > 0 ? `-${summary.spent} cr` : "0 cr"}</div>
          <div class="stat-hint">Escrowed on bookings</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Refunds</div>
          <div class="stat-value text-success">+${summary.refunded} cr</div>
          <div class="stat-hint">From cancelled sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Transactions</div>
          <div class="stat-value" style="color:var(--primary);">${summary.transactionCount}</div>
          <div class="stat-hint">Ledger entries recorded</div>
        </div>
      </div>
    `;

    document.getElementById("wallet-accounting-card").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <strong style="font-size:0.98rem;">Platform Escrow &amp; Credit Conservation Audit</strong>
          <div class="text-muted" style="font-size:0.83rem;margin-top:2px;">
            ${activeMember.name} currently has <strong>${summary.heldEscrow} credits</strong> held in booking escrow.
            Across all 6 members: Member Wallets (${audit.totalMemberBalances}) + Held Escrow (${audit.totalHeldEscrow}) + Platform Reserve (${audit.totalReserve}) = <strong>${audit.conservedTotal} / ${audit.totalStarting} credits</strong>.
          </div>
        </div>
        <span class="badge ${audit.isBalanced ? "badge-success" : "badge-danger"}">
          ${audit.isBalanced ? "Accounting Invariant Verified" : "Imbalance Detected"}
        </span>
      </div>
    `;

    let txs = state.transactions
      .filter((tx) => tx.memberId === activeMember.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (walletFilter !== "all") {
      txs = txs.filter((tx) => tx.type === walletFilter);
    }

    const wrap = document.getElementById("wallet-ledger-wrap");
    if (txs.length === 0) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>No transactions ${walletFilter === "all" ? "yet" : `of type "${esc(walletFilter)}"`}</h3>
          <p>${esc(activeMember.name)} starts with 10 credits. Book a session or complete a teaching session to record ledger entries.</p>
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date &amp; Time</th>
              <th>Type</th>
              <th>Session / Offer</th>
              <th>Booking Ref</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${txs
              .map((tx) => {
                const isPositive = tx.amount > 0;
                const isZero = tx.amount === 0;
                const typeBadgeClass =
                  tx.type === "Earning"
                    ? "badge-success"
                    : tx.type === "Refund"
                    ? "badge-teal"
                    : "badge-coral";
                const amountText = isPositive ? `+${tx.amount} cr` : `${tx.amount} cr`;
                const amountClass = isPositive ? "text-success" : isZero ? "text-muted" : "text-danger";

                return `
                  <tr>
                    <td class="mono">${esc(tx.id)}</td>
                    <td>${esc(formatDateTime(tx.date))}</td>
                    <td><span class="badge ${typeBadgeClass}">${esc(tx.type)}</span></td>
                    <td>${esc(tx.description)}</td>
                    <td class="mono">${esc(tx.sessionId)}</td>
                    <td class="mono ${amountClass}"><strong>${esc(amountText)}</strong></td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderMySessions() {
    const nowMs = Date.now();
    const activeBookingsCount = BusinessRules.getActiveLearnerBookings(state, state.activeMemberId).length;
    document.getElementById("sessions-limit-badge").textContent = `Active Bookings: ${activeBookingsCount} / ${MAX_ACTIVE_BOOKINGS}`;

    const listContainer = document.getElementById("sessions-list-container");
    const calContainer = document.getElementById("sessions-calendar-container");
    listContainer.hidden = sessionsSubView !== "list";
    calContainer.hidden = sessionsSubView !== "calendar";

    if (sessionsSubView === "list") {
      let sessions = state.bookings
        .filter((b) => b.learnerId === state.activeMemberId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      if (sessionsStatusFilter !== "all") {
        sessions = sessions.filter((b) => b.status === sessionsStatusFilter);
      }

      const grid = document.getElementById("sessions-cards-grid");
      if (sessions.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No ${sessionsStatusFilter === "all" ? "" : esc(sessionsStatusFilter.toLowerCase()) + " "}sessions found</h3>
            <p>Explore the Skill Marketplace to book a peer-learning session with your time credits.</p>
            <button type="button" class="btn btn-primary btn-sm" data-nav="marketplace" style="margin-top:8px;">Explore Marketplace</button>
          </div>
        `;
      } else {
        grid.innerHTML = sessions
          .map((b) => {
            const offer = BusinessRules.getOffer(state, b.offerId);
            const mentor = offer ? BusinessRules.getMember(state, offer.mentorId) : null;
            const statusBadge =
              b.status === "Booked"
                ? "badge-teal"
                : b.status === "Completed"
                ? "badge-success"
                : "badge-danger";

            const policyPreview = offer
              ? BusinessRules.calculateCancellationRefund(offer.cost, b.slot, nowMs)
              : { isEarly: true, refundAmount: 0 };

            let actionSection = "";
            if (b.status === "Booked") {
              actionSection = `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap;">
                  <span class="text-muted" style="font-size:0.8rem;">
                    ${esc(formatCountdown(b.slot, nowMs))} &bull; Cancel now refunds <strong>${policyPreview.refundAmount} cr</strong>
                  </span>
                  <button type="button" class="btn btn-danger-outline btn-sm" data-cancel-booking="${esc(b.id)}">
                    Cancel Session
                  </button>
                </div>
              `;
            } else if (b.status === "Completed") {
              if (b.rating !== null && b.rating !== undefined) {
                actionSection = `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
                    <span class="badge badge-success">Rated ${b.rating} / 5 ★</span>
                    <span class="text-muted" style="font-size:0.78rem;">Rating locked</span>
                  </div>
                `;
              } else {
                actionSection = `
                  <div style="padding-top:12px;border-top:1px solid var(--border);" data-rating-widget="${esc(b.id)}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                      <div>
                        <strong style="font-size:0.84rem;display:block;">Rate this completed session</strong>
                        <div class="star-rating" role="group" aria-label="Rate 1 to 5 stars">
                          ${[1, 2, 3, 4, 5]
                            .map(
                              (star) =>
                                `<button type="button" class="star-btn" data-star-pick="${esc(b.id)}" data-stars="${star}" aria-label="Rate ${star} star${star > 1 ? "s" : ""}">&#9733;</button>`
                            )
                            .join("")}
                        </div>
                      </div>
                      <button type="button" class="btn btn-primary btn-sm" data-submit-rating="${esc(b.id)}" data-selected-stars="0" disabled>
                        Submit Rating
                      </button>
                    </div>
                  </div>
                `;
              }
            } else if (b.status === "Cancelled") {
              actionSection = `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border);font-size:0.82rem;">
                  <span class="text-muted">Cancelled ${esc(formatDateTime(b.cancelledAt))}</span>
                  <strong class="text-success">Refunded: ${b.refundAmount} cr</strong>
                </div>
              `;
            }

            return `
              <article class="card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                  <span class="mono badge badge-neutral">${esc(b.id)}</span>
                  <span class="badge ${statusBadge}">${esc(b.status)}</span>
                </div>
                <h3 style="margin:0 0 6px;font-size:1.05rem;">${esc(offer ? offer.title : "Skill Session")}</h3>
                <div class="text-muted" style="font-size:0.85rem;margin-bottom:12px;">
                  Mentor: <strong>${esc(mentor ? mentor.name : "Unknown")}</strong>
                </div>
                <div class="grid-2" style="gap:8px;font-size:0.84rem;background:var(--surface-subtle);padding:10px 12px;border-radius:var(--radius-sm);margin-bottom:12px;">
                  <div><span class="text-muted">Date:</span> <strong>${esc(formatDate(b.slot))}</strong></div>
                  <div><span class="text-muted">Time:</span> <strong>${esc(formatTime(b.slot))}</strong></div>
                  <div><span class="text-muted">Duration:</span> <strong>${offer ? offer.duration : 60} min</strong></div>
                  <div><span class="text-muted">Cost:</span> <strong>${offer ? offer.cost : 0} cr</strong></div>
                </div>
                ${actionSection}
              </article>
            `;
          })
          .join("");
      }
    } else {
      renderSessionsCalendar(nowMs);
    }
  }

  function renderSessionsCalendar(nowMs) {
    const calGrid = document.getElementById("sessions-calendar-grid");
    const startOfToday = new Date(nowMs);
    startOfToday.setHours(0, 0, 0, 0);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const dayStart = new Date(startOfToday.getTime() + i * 86400000);
      const dayEnd = new Date(dayStart.getTime() + 86400000);
      const dayBookings = state.bookings
        .filter((b) => {
          if (b.status !== "Booked") return false;
          const off = BusinessRules.getOffer(state, b.offerId);
          const isLearner = b.learnerId === state.activeMemberId;
          const isMentor = off && off.mentorId === state.activeMemberId;
          if (!isLearner && !isMentor) return false;
          const ms = new Date(b.slot).getTime();
          return ms >= dayStart.getTime() && ms < dayEnd.getTime();
        })
        .sort((a, b) => new Date(a.slot).getTime() - new Date(b.slot).getTime());

      days.push({ dayStart, dayBookings });
    }

    calGrid.innerHTML = days
      .map(({ dayStart, dayBookings }) => {
        const dayLabel = dayStart.toLocaleDateString(undefined, { weekday: "short" });
        const dateNum = dayStart.toLocaleDateString(undefined, { month: "short", day: "numeric" });
        return `
          <div class="cal-day">
            <div class="cal-day-head">
              <span>${esc(dayLabel)}</span>
              <span class="text-muted">${esc(dateNum)}</span>
            </div>
            ${
              dayBookings.length === 0
                ? `<div class="text-muted" style="font-size:0.78rem;margin:auto 0;text-align:center;">No booked sessions</div>`
                : dayBookings
                    .map((b) => {
                      const off = BusinessRules.getOffer(state, b.offerId);
                      const isTeaching = off && off.mentorId === state.activeMemberId;
                      const peer = isTeaching
                        ? BusinessRules.getMember(state, b.learnerId)
                        : off
                        ? BusinessRules.getMember(state, off.mentorId)
                        : null;
                      return `
                        <div class="cal-event ${isTeaching ? "teaching" : ""}">
                          <div style="font-weight:700;">${esc(formatTime(b.slot))}</div>
                          <div style="font-weight:600;margin:2px 0;">${esc(off ? off.title : b.id)}</div>
                          <div class="text-muted">${isTeaching ? "Teaching" : "Learning with"} ${esc(peer ? peer.name : "")}</div>
                        </div>
                      `;
                    })
                    .join("")
            }
          </div>
        `;
      })
      .join("");
  }

  function renderPendingSlots() {
    const container = document.getElementById("pending-slots-list");
    if (pendingNewOfferSlots.length === 0) {
      container.innerHTML = `<span class="text-muted" style="font-size:0.8rem;">No slots added yet.</span>`;
      return;
    }
    container.innerHTML = pendingNewOfferSlots
      .map(
        (iso, idx) => `
        <span class="slot-chip">
          ${esc(formatDateTime(iso))}
          <button type="button" data-remove-pending-slot="${idx}" aria-label="Remove slot">&times;</button>
        </span>
      `
      )
      .join("");
  }

  function renderMentorDesk() {
    const nowMs = Date.now();
    const catSelect = document.getElementById("offer-category");
    if (catSelect.options.length === 0) {
      catSelect.innerHTML = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    }

    // Default date/time bounds for slot builder (local timezone)
    const dateInput = document.getElementById("slot-date-input");
    const timeInput = document.getElementById("slot-time-input");
    const toLocalYMD = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };
    dateInput.min = toLocalYMD(new Date(nowMs));
    dateInput.max = toLocalYMD(new Date(nowMs + SEVEN_DAYS_MS));
    if (!dateInput.value) {
      dateInput.value = toLocalYMD(new Date(nowMs + 86400000));
    }
    if (!timeInput.value) {
      timeInput.value = "16:00";
    }

    renderPendingSlots();

    // Published offers by current member
    const myOffers = state.offers.filter((o) => o.mentorId === state.activeMemberId);
    document.getElementById("mentor-offers-count").textContent = `${myOffers.length} Offer${myOffers.length === 1 ? "" : "s"}`;

    const myOfferIds = new Set(myOffers.map((o) => o.id));
    const myMentorBookings = state.bookings.filter((b) => myOfferIds.has(b.offerId));
    const activeStudentBookings = myMentorBookings.filter((b) => b.status === "Booked").length;
    const completedTaught = myMentorBookings.filter((b) => b.status === "Completed").length;
    const mentorEarned = state.transactions
      .filter((tx) => tx.memberId === state.activeMemberId && tx.type === "Earning")
      .reduce((sum, tx) => sum + tx.amount, 0);
    const mentorRatingCount = myOffers.reduce((s, o) => s + (o.ratingCount || 0), 0);
    const mentorRatingSum = myOffers.reduce(
      (s, o) => s + (Number.isFinite(o.ratingSum) ? o.ratingSum : (o.rating || 0) * (o.ratingCount || 0)),
      0
    );
    const mentorAvg = mentorRatingCount > 0 ? (mentorRatingSum / mentorRatingCount).toFixed(2) : "—";

    document.getElementById("mentor-earnings-summary").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <strong style="font-size:0.96rem;color:var(--text);">Mentor Earnings &amp; Teaching Summary</strong>
        <span class="badge badge-teal">${mentorAvg === "—" ? "No ratings yet" : `★ ${mentorAvg} avg (${mentorRatingCount})`}</span>
      </div>
      <div class="grid-4" style="gap:12px;">
        <div class="stat-card">
          <div class="stat-label">Mentor Earnings</div>
          <div class="stat-value text-success">+${mentorEarned} cr</div>
          <div class="stat-hint">Released from escrow</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Completed Sessions</div>
          <div class="stat-value" style="color:var(--primary);">${completedTaught}</div>
          <div class="stat-hint">Sessions taught &amp; verified</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Student Bookings</div>
          <div class="stat-value">${activeStudentBookings}</div>
          <div class="stat-hint">Active upcoming sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Published Offers</div>
          <div class="stat-value">${myOffers.length}</div>
          <div class="stat-hint">Live in catalogue</div>
        </div>
      </div>
    `;

    const publishedEl = document.getElementById("mentor-published-offers");
    if (myOffers.length === 0) {
      publishedEl.innerHTML = `
        <div class="empty-state">
          <h3>No published offers yet</h3>
          <p>Use the form on the left to publish your first skill offer.</p>
        </div>
      `;
    } else {
      publishedEl.innerHTML = myOffers
        .map((o) => {
          const openSlots = BusinessRules.getFutureAvailableSlots(state, o, nowMs).length;
          const totalBookings = state.bookings.filter((b) => b.offerId === o.id).length;
          return `
            <div style="padding:12px 14px;border-radius:var(--radius-md);background:var(--surface-subtle);border:1px solid var(--border);">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                <div>
                  <strong style="font-size:0.95rem;">${esc(o.title)}</strong>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                    <span class="badge badge-teal">${esc(o.category)}</span>
                    <span class="badge badge-neutral">${esc(o.level)}</span>
                    <span class="badge badge-neutral">${o.duration} min</span>
                  </div>
                </div>
                <span class="offer-cost">${o.cost} cr</span>
              </div>
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:10px;font-size:0.8rem;color:var(--muted);">
                <span>Rating: <strong>${esc(renderStarsText(o.rating, o.ratingCount))}</strong></span>
                <span>Available Slots: <strong>${openSlots}</strong></span>
                <span>Total Bookings: <strong>${totalBookings}</strong></span>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Learner bookings on current member's offers (sorted by session start time)
    const incoming = myMentorBookings
      .slice()
      .sort((a, b) => new Date(a.slot).getTime() - new Date(b.slot).getTime());

    const bookingsWrap = document.getElementById("mentor-bookings-wrap");
    if (incoming.length === 0) {
      bookingsWrap.innerHTML = `
        <div class="empty-state">
          <h3>No learner bookings yet</h3>
          <p>When another demo member books one of your offers, it will appear here for session completion.</p>
        </div>
      `;
    } else {
      bookingsWrap.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Learner</th>
                <th>Offer Title</th>
                <th>Session Date &amp; Time</th>
                <th>Duration</th>
                <th>Credits</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${incoming
                .map((b) => {
                  const offer = BusinessRules.getOffer(state, b.offerId);
                  const learner = BusinessRules.getMember(state, b.learnerId);
                  const startMs = new Date(b.slot).getTime();
                  const readyToComplete = b.status === "Booked" && nowMs >= startMs;
                  const statusClass =
                    b.status === "Booked"
                      ? "badge-teal"
                      : b.status === "Completed"
                      ? "badge-success"
                      : "badge-danger";

                  let actionCell = `<span class="text-muted" style="font-size:0.8rem;">Terminal (${esc(b.status)})</span>`;
                  if (b.status === "Booked") {
                    actionCell = `
                      <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start;">
                        <button type="button" class="btn ${readyToComplete ? "btn-primary" : "btn-outline"} btn-sm" data-complete-booking="${esc(b.id)}">
                          Mark Completed
                        </button>
                        <span class="text-muted" style="font-size:0.74rem;">${esc(formatCountdown(b.slot, nowMs))}</span>
                      </div>
                    `;
                  }

                  return `
                    <tr>
                      <td class="mono">${esc(b.id)}</td>
                      <td><strong>${esc(learner ? learner.name : "Learner")}</strong></td>
                      <td>${esc(offer ? offer.title : b.offerId)}</td>
                      <td>${esc(formatDateTime(b.slot))}</td>
                      <td>${offer ? offer.duration : 60} min</td>
                      <td class="mono"><strong>${offer ? offer.cost : 0} cr</strong></td>
                      <td><span class="badge ${statusClass}">${esc(b.status)}</span></td>
                      <td>${actionCell}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function renderProfile() {
    const activeMember = BusinessRules.getMember(state, state.activeMemberId);
    const summary = BusinessRules.getWalletSummary(state, activeMember.id);
    const myOffers = state.offers.filter((o) => o.mentorId === activeMember.id);
    const myOfferIds = new Set(myOffers.map((o) => o.id));

    const sessionsTaught = state.bookings.filter(
      (b) => myOfferIds.has(b.offerId) && b.status === "Completed"
    ).length;
    const sessionsAttended = state.bookings.filter(
      (b) => b.learnerId === activeMember.id && b.status === "Completed"
    ).length;

    const ratingTotalCount = myOffers.reduce((s, o) => s + (o.ratingCount || 0), 0);
    const ratingSum = myOffers.reduce(
      (s, o) => s + (Number.isFinite(o.ratingSum) ? o.ratingSum : (o.rating || 0) * (o.ratingCount || 0)),
      0
    );
    const avgMentorRating = ratingTotalCount > 0 ? (ratingSum / ratingTotalCount).toFixed(2) : "—";

    document.getElementById("profile-identity-card").innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
        <span class="avatar avatar-lg" style="width:56px;height:56px;font-size:1.2rem;">${esc(initials(activeMember.name))}</span>
        <div>
          <h2 style="margin:0;font-size:1.25rem;">${esc(activeMember.name)}</h2>
          <div class="text-muted" style="font-size:0.85rem;">${esc(activeMember.focus)}</div>
        </div>
      </div>
      <p class="text-muted" style="font-size:0.88rem;margin:0 0 14px;">${esc(activeMember.bio)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <span class="badge badge-teal">${summary.balance} Current Credits</span>
        <span class="badge badge-coral">Demo Member</span>
      </div>
    `;

    document.getElementById("profile-stats-grid").innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Current Credits</div>
        <div class="stat-value" style="color:var(--primary);">${summary.balance}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Sessions Taught</div>
        <div class="stat-value">${sessionsTaught}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Sessions Attended</div>
        <div class="stat-value">${sessionsAttended}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Avg Mentor Rating</div>
        <div class="stat-value">${avgMentorRating === "—" ? "—" : `★ ${avgMentorRating}`}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Published Offers</div>
        <div class="stat-value">${myOffers.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Credits Earned</div>
        <div class="stat-value text-success">+${summary.earned}</div>
      </div>
    `;

    const myTxs = state.transactions
      .filter((tx) => tx.memberId === activeMember.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 6);

    const actList = document.getElementById("profile-activity-list");
    if (myTxs.length === 0) {
      actList.innerHTML = `<div class="text-muted" style="font-size:0.86rem;">No recent activity for ${esc(activeMember.name)} yet.</div>`;
    } else {
      actList.innerHTML = myTxs
        .map(
          (tx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--radius-sm);background:var(--surface-subtle);">
            <div>
              <div style="font-weight:600;font-size:0.86rem;">${esc(tx.description)}</div>
              <div class="text-muted" style="font-size:0.76rem;">${esc(tx.type)} &bull; ${esc(formatDateTime(tx.date))}</div>
            </div>
            <span class="mono ${tx.amount > 0 ? "text-success" : tx.amount < 0 ? "text-danger" : "text-muted"}" style="font-weight:700;">
              ${tx.amount > 0 ? `+${tx.amount}` : tx.amount} cr
            </span>
          </div>
        `
        )
        .join("");
    }
  }

  function renderBookingModal() {
    const offer = BusinessRules.getOffer(state, activeBookingModalOfferId);
    if (!offer) return;
    const nowMs = Date.now();
    const mentor = BusinessRules.getMember(state, offer.mentorId);
    const learner = BusinessRules.getMember(state, state.activeMemberId);
    const balance = BusinessRules.calculateMemberBalance(state, learner.id);
    const futureAvailable = BusinessRules.getFutureAvailableSlots(state, offer, nowMs);

    const unavailableSlots = offer.slots
      .filter((s) => !BusinessRules.isSlotAvailable(state, offer, s, nowMs))
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    if (!selectedBookingSlotIso && futureAvailable.length > 0) {
      selectedBookingSlotIso = futureAvailable[0];
    }

    document.getElementById("booking-modal-subtitle").textContent =
      `Mentored by ${mentor ? mentor.name : "Peer"} • ${offer.category} • ${offer.level}`;

    const slotsToRender = showUnavailableModalSlots
      ? [...futureAvailable, ...unavailableSlots]
      : futureAvailable;

    const body = document.getElementById("booking-modal-body");
    body.innerHTML = `
      <div style="background:var(--surface-subtle);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;margin-bottom:16px;">
        <strong style="font-size:1.05rem;display:block;margin-bottom:4px;">${esc(offer.title)}</strong>
        <p class="text-muted" style="margin:0 0 10px;font-size:0.85rem;">${esc(offer.description)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;font-size:0.84rem;">
          <span>Duration: <strong>${offer.duration} minutes</strong></span>
          <span>Session Cost: <strong>${offer.cost} credits</strong></span>
          <span>Your Balance: <strong class="${balance < offer.cost ? "text-danger" : "text-success"}">${balance} credits</strong></span>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">Select a Time Slot (Next 7 Days)</strong>
          ${
            unavailableSlots.length > 0
              ? `<button type="button" id="toggle-unavail-slots-btn" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:4px 8px;">
                  ${showUnavailableModalSlots ? "Hide" : "Show"} occupied/past slots (${unavailableSlots.length})
                </button>`
              : ""
          }
        </div>

        ${
          slotsToRender.length === 0
            ? `<div class="alert alert-warning" style="margin-top:10px;">No future available slots remain on this offer.</div>`
            : `<div class="slot-grid">
                ${slotsToRender
                  .map((slotIso) => {
                    const slotMs = new Date(slotIso).getTime();
                    const isPast = slotMs <= nowMs;
                    const isTaken = BusinessRules.isSlotOccupied(state, offer.id, slotIso);
                    const isSelected = selectedBookingSlotIso === slotIso;
                    const statusTag = isPast
                      ? '<span class="badge badge-danger">Past</span>'
                      : isTaken
                      ? '<span class="badge badge-warning">Booked</span>'
                      : '<span class="badge badge-success">Available</span>';

                    return `
                      <button type="button" class="slot-option ${isSelected ? "selected" : ""} ${isPast || isTaken ? "unavailable" : ""}" data-select-slot="${esc(slotIso)}">
                        <div>
                          <div style="font-weight:700;font-size:0.84rem;">${esc(formatDate(slotIso))}</div>
                          <div class="text-muted" style="font-size:0.78rem;">${esc(formatTime(slotIso))}</div>
                        </div>
                        ${statusTag}
                      </button>
                    `;
                  })
                  .join("")}
              </div>`
        }
      </div>

      <div id="booking-modal-feedback" style="margin-bottom:14px;"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap;">
        <div class="text-muted" style="font-size:0.82rem;">
          Remaining after booking: <strong>${balance - offer.cost} credits</strong>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-outline" data-close-modal="booking-modal">Cancel</button>
          <button type="button" id="confirm-booking-btn" class="btn btn-primary" ${!selectedBookingSlotIso ? "disabled" : ""}>
            Confirm Booking (${offer.cost} cr)
          </button>
        </div>
      </div>
    `;
  }

  function renderBookingConfirmation(result, offer) {
    const mentor = BusinessRules.getMember(state, offer.mentorId);
    document.getElementById("booking-modal-body").innerHTML = `
      <div class="alert alert-success" style="margin-bottom:16px;">
        <div>
          <strong>Booking Confirmed!</strong>
          <div style="font-size:0.83rem;margin-top:2px;">Your credits have been placed safely in escrow until session completion.</div>
        </div>
      </div>

      <div style="background:var(--surface-subtle);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;display:grid;gap:8px;font-size:0.88rem;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Booking ID</span><strong class="mono">${esc(result.booking.id)}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Skill</span><strong>${esc(offer.title)}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Mentor</span><strong>${esc(mentor ? mentor.name : "")}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Session Date</span><strong>${esc(formatDate(result.booking.slot))}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Session Time</span><strong>${esc(formatTime(result.booking.slot))}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Duration</span><strong>${offer.duration} minutes</strong></div>
        <div style="display:flex;justify-content:space-between;"><span class="text-muted">Credits Deducted</span><strong class="text-danger">-${offer.cost} cr</strong></div>
        <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span class="text-muted">Remaining Balance</span><strong style="color:var(--primary);">${result.remainingBalance} credits</strong></div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" class="btn btn-outline" data-close-modal="booking-modal">Keep Browsing</button>
        <button type="button" id="go-to-sessions-after-book" class="btn btn-primary">View My Sessions</button>
      </div>
    `;
  }

  function renderCurrentView() {
    renderHeader();
    renderNotifications();
    if (activeView === "home") renderHome();
    else if (activeView === "marketplace") renderMarketplace();
    else if (activeView === "wallet") renderWallet();
    else if (activeView === "sessions") renderMySessions();
    else if (activeView === "mentor") renderMentorDesk();
    else if (activeView === "profile") renderProfile();
  }

  /* =========================================================================
   * SECTION 6: EVENT HANDLERS & INTERACTIVITY
   * ========================================================================= */
  function exportWalletCSV() {
    const member = BusinessRules.getMember(state, state.activeMemberId);
    const txs = state.transactions
      .filter((tx) => tx.memberId === member.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const headers = ["Date", "Transaction ID", "Transaction Type", "Description", "Booking Reference", "Amount"];
    const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = txs.map((tx) => [
      csvCell(new Date(tx.date).toISOString()),
      csvCell(tx.id),
      csvCell(tx.type),
      csvCell(tx.description),
      csvCell(tx.sessionId),
      csvCell(tx.amount)
    ].join(","));

    const csvContent = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `skillswap-ledger-${member.name.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("CSV Exported", `Downloaded wallet ledger for ${member.name}.`, "success");
  }

  function handleResetDemoData() {
    openConfirmDialog({
      title: "Reset Demo Data?",
      confirmLabel: "Reset Everything",
      html: `
        <p style="margin:0;">This will restore all six demo members (Aarav, Meera, Rohan, Sara, Kabir, Ishita) to <strong>10 starting credits</strong>, restore the 14 sample offers, and clear all custom offers, bookings, transactions, escrow, and reserve records.</p>
      `,
      onConfirm: () => {
        state = createInitialState();
        pendingNewOfferSlots = [];
        saveState(state);
        closeModal("confirm-modal");
        renderCurrentView();
        showToast("Demo Data Reset", "All members restored to 10 credits and initial sample offers.", "success");
      }
    });
  }

  // Global click delegation
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      navigateTo(navBtn.dataset.nav);
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) {
      e.target.classList.remove("open");
      return;
    }

    const openBookBtn = e.target.closest("[data-open-book]");
    if (openBookBtn) {
      activeBookingModalOfferId = openBookBtn.dataset.openBook;
      selectedBookingSlotIso = null;
      showUnavailableModalSlots = false;
      renderBookingModal();
      openModal("booking-modal");
      return;
    }

    const selectSlotBtn = e.target.closest("[data-select-slot]");
    if (selectSlotBtn) {
      selectedBookingSlotIso = selectSlotBtn.dataset.selectSlot;
      renderBookingModal();
      return;
    }

    if (e.target.id === "toggle-unavail-slots-btn") {
      showUnavailableModalSlots = !showUnavailableModalSlots;
      renderBookingModal();
      return;
    }

    if (e.target.id === "confirm-booking-btn") {
      const result = BusinessRules.createBooking(state, {
        offerId: activeBookingModalOfferId,
        learnerId: state.activeMemberId,
        slotIso: selectedBookingSlotIso
      });

      if (!result.ok) {
        document.getElementById("booking-modal-feedback").innerHTML = `
          <div class="alert alert-danger" role="alert">${esc(result.error)}</div>
        `;
        showToast("Booking Blocked", result.error, "error");
        return;
      }

      const offer = BusinessRules.getOffer(state, activeBookingModalOfferId);
      saveState(state);
      renderBookingConfirmation(result, offer);
      renderCurrentView();
      pushNotification(
        "Session Booked",
        `Booked "${offer.title}" (${result.booking.id}) for ${offer.cost} credits.`,
        "success"
      );
      return;
    }

    if (e.target.id === "go-to-sessions-after-book") {
      closeModal("booking-modal");
      navigateTo("sessions");
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-booking]");
    if (cancelBtn) {
      const bookingId = cancelBtn.dataset.cancelBooking;
      const booking = BusinessRules.getBooking(state, bookingId);
      const offer = booking ? BusinessRules.getOffer(state, booking.offerId) : null;
      if (!booking || !offer) return;

      const policy = BusinessRules.calculateCancellationRefund(offer.cost, booking.slot);
      openConfirmDialog({
        title: "Cancel Booked Session?",
        confirmLabel: `Cancel (${policy.refundAmount} cr refund)`,
        html: `
          <p style="margin:0 0 10px;">Are you sure you want to cancel <strong>${esc(offer.title)}</strong> (${esc(booking.id)})?</p>
          <div class="alert ${policy.isEarly ? "alert-info" : "alert-warning"}">
            <div>
              <strong>${policy.isEarly ? "Early Cancellation (100% Refund)" : "Late Cancellation (< 2 hrs, 50% Floored Refund)"}</strong><br/>
              You will receive <strong>${policy.refundAmount} credit${policy.refundAmount === 1 ? "" : "s"}</strong> back immediately.${policy.retainedAmount > 0 ? ` ${policy.retainedAmount} credit(s) stay in Platform Reserve.` : ""}
            </div>
          </div>
        `,
        onConfirm: () => {
          const res = BusinessRules.cancelBooking(state, {
            bookingId,
            actorId: state.activeMemberId
          });
          closeModal("confirm-modal");
          if (!res.ok) {
            document.getElementById("sessions-alert-area").innerHTML = `<div class="alert alert-danger">${esc(res.error)}</div>`;
            showToast("Cancellation Failed", res.error, "error");
            return;
          }
          saveState(state);
          renderCurrentView();
          pushNotification(
            "Session Cancelled & Refunded",
            `${booking.id} cancelled. Refunded ${res.policy.refundAmount} credit(s) to your wallet.`,
            "success"
          );
        }
      });
      return;
    }

    const starBtn = e.target.closest("[data-star-pick]");
    if (starBtn) {
      const bookingId = starBtn.dataset.starPick;
      const stars = Number(starBtn.dataset.stars);
      const widget = document.querySelector(`[data-rating-widget="${CSS.escape(bookingId)}"]`);
      if (!widget) return;
      widget.querySelectorAll("[data-star-pick]").forEach((btn) => {
        btn.classList.toggle("filled", Number(btn.dataset.stars) <= stars);
      });
      const submitBtn = widget.querySelector("[data-submit-rating]");
      submitBtn.dataset.selectedStars = String(stars);
      submitBtn.disabled = false;
      return;
    }

    const submitRatingBtn = e.target.closest("[data-submit-rating]");
    if (submitRatingBtn) {
      const bookingId = submitRatingBtn.dataset.submitRating;
      const stars = Number(submitRatingBtn.dataset.selectedStars);
      const res = BusinessRules.submitRating(state, {
        bookingId,
        learnerId: state.activeMemberId,
        stars
      });
      if (!res.ok) {
        document.getElementById("sessions-alert-area").innerHTML = `<div class="alert alert-danger">${esc(res.error)}</div>`;
        showToast("Rating Blocked", res.error, "error");
        return;
      }
      saveState(state);
      renderCurrentView();
      pushNotification(
        "Rating Submitted",
        `Rated "${res.offer.title}" ${stars}/5 stars. Updated avg: ${res.offer.rating.toFixed(1)}.`,
        "success"
      );
      return;
    }

    const completeBtn = e.target.closest("[data-complete-booking]");
    if (completeBtn) {
      const bookingId = completeBtn.dataset.completeBooking;
      const res = BusinessRules.completeSession(state, {
        bookingId,
        mentorId: state.activeMemberId
      });
      const alertBox = document.getElementById("mentor-desk-alert");
      if (!res.ok) {
        alertBox.innerHTML = `<div class="alert alert-danger" role="alert">${esc(res.error)}</div>`;
        showToast("Cannot Complete Yet", res.error, "error");
        return;
      }
      alertBox.innerHTML = `<div class="alert alert-success">Session ${esc(bookingId)} marked Completed! +${res.earnedAmount} credits added to your wallet.</div>`;
      saveState(state);
      renderCurrentView();
      pushNotification(
        "Session Completed & Credits Earned",
        `Completed ${bookingId} and earned +${res.earnedAmount} credits from escrow.`,
        "success"
      );
      return;
    }

    const removePendingSlotBtn = e.target.closest("[data-remove-pending-slot]");
    if (removePendingSlotBtn) {
      const idx = Number(removePendingSlotBtn.dataset.removePendingSlot);
      pendingNewOfferSlots.splice(idx, 1);
      renderPendingSlots();
      return;
    }

    const quickSlotBtn = e.target.closest(".quick-slot-btn");
    if (quickSlotBtn) {
      const mins = Number(quickSlotBtn.dataset.mins);
      const targetIso = new Date(Date.now() + mins * 60000).toISOString();
      const feedback = document.getElementById("create-offer-feedback");
      if (pendingNewOfferSlots.some((s) => Math.abs(new Date(s).getTime() - new Date(targetIso).getTime()) < 60000)) {
        feedback.innerHTML = `<div class="alert alert-danger">A slot at that time is already added.</div>`;
        return;
      }
      pendingNewOfferSlots.push(targetIso);
      feedback.innerHTML = "";
      renderPendingSlots();
      return;
    }

    const txFilterBtn = e.target.closest("[data-tx-filter]");
    if (txFilterBtn) {
      walletFilter = txFilterBtn.dataset.txFilter;
      document.querySelectorAll("[data-tx-filter]").forEach((b) => b.classList.toggle("active", b === txFilterBtn));
      renderWallet();
      return;
    }

    const statusFilterBtn = e.target.closest("[data-session-status]");
    if (statusFilterBtn) {
      sessionsStatusFilter = statusFilterBtn.dataset.sessionStatus;
      document.querySelectorAll("[data-session-status]").forEach((b) => b.classList.toggle("active", b === statusFilterBtn));
      renderMySessions();
      return;
    }

    const sessionsViewBtn = e.target.closest("[data-sessions-view]");
    if (sessionsViewBtn) {
      sessionsSubView = sessionsViewBtn.dataset.sessionsView;
      document.querySelectorAll("[data-sessions-view]").forEach((b) => b.classList.toggle("active", b === sessionsViewBtn));
      renderMySessions();
      return;
    }
  });

  // Specific Controls
  document.getElementById("member-switcher").addEventListener("change", (e) => {
    state.activeMemberId = e.target.value;
    saveState(state);
    document.getElementById("sessions-alert-area").innerHTML = "";
    document.getElementById("mentor-desk-alert").innerHTML = "";
    renderCurrentView();
    const m = BusinessRules.getMember(state, state.activeMemberId);
    showToast("Switched Demo Member", `Now viewing SkillSwap as ${m ? m.name : "member"}.`, "info");
  });

  ["mkt-search", "mkt-category", "mkt-level", "mkt-sort"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener(id === "mkt-search" ? "input" : "change", renderMarketplace);
  });

  document.getElementById("mkt-clear-filters").addEventListener("click", () => {
    document.getElementById("mkt-search").value = "";
    document.getElementById("mkt-category").value = "all";
    document.getElementById("mkt-level").value = "all";
    document.getElementById("mkt-sort").value = "recommended";
    renderMarketplace();
  });

  document.getElementById("export-csv-btn").addEventListener("click", exportWalletCSV);
  document.getElementById("reset-demo-btn").addEventListener("click", handleResetDemoData);
  document.getElementById("mobile-reset-btn").addEventListener("click", () => {
    document.getElementById("mobile-drawer").classList.remove("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
    handleResetDemoData();
  });
  document.getElementById("profile-reset-btn").addEventListener("click", handleResetDemoData);

  document.getElementById("confirm-modal-ok").addEventListener("click", () => {
    if (typeof pendingConfirmCallback === "function") {
      const cb = pendingConfirmCallback;
      pendingConfirmCallback = null;
      cb();
    }
  });

  document.getElementById("add-slot-btn").addEventListener("click", () => {
    const dateVal = document.getElementById("slot-date-input").value;
    const timeVal = document.getElementById("slot-time-input").value;
    const feedback = document.getElementById("create-offer-feedback");

    if (!dateVal || !timeVal) {
      feedback.innerHTML = `<div class="alert alert-danger">Please choose both a date and time for the slot.</div>`;
      return;
    }
    const parsed = new Date(`${dateVal}T${timeVal}`);
    const ms = parsed.getTime();
    const nowMs = Date.now();

    if (!Number.isFinite(ms)) {
      feedback.innerHTML = `<div class="alert alert-danger">Invalid date or time selected.</div>`;
      return;
    }
    if (ms <= nowMs) {
      feedback.innerHTML = `<div class="alert alert-danger">Time slot must be in the future.</div>`;
      return;
    }
    if (ms > nowMs + SEVEN_DAYS_MS) {
      feedback.innerHTML = `<div class="alert alert-danger">Time slot must fall within the next 7 days.</div>`;
      return;
    }
    const iso = parsed.toISOString();
    if (pendingNewOfferSlots.some((s) => new Date(s).getTime() === ms)) {
      feedback.innerHTML = `<div class="alert alert-danger">Duplicate time slot cannot be added twice.</div>`;
      return;
    }

    pendingNewOfferSlots.push(iso);
    feedback.innerHTML = "";
    renderPendingSlots();
  });

  document.getElementById("create-offer-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("create-offer-feedback");
    const res = BusinessRules.createOffer(state, {
      mentorId: state.activeMemberId,
      title: document.getElementById("offer-title").value,
      category: document.getElementById("offer-category").value,
      level: document.getElementById("offer-level").value,
      duration: document.getElementById("offer-duration").value,
      cost: document.getElementById("offer-cost").value,
      description: document.getElementById("offer-description").value,
      slots: pendingNewOfferSlots
    });

    if (!res.ok) {
      feedback.innerHTML = `<div class="alert alert-danger" role="alert">${esc(res.error)}</div>`;
      showToast("Offer Validation Error", res.error, "error");
      return;
    }

    saveState(state);
    pendingNewOfferSlots = [];
    e.target.reset();
    feedback.innerHTML = `<div class="alert alert-success">Offer "${esc(res.offer.title)}" published to the Skill Marketplace!</div>`;
    renderCurrentView();
    pushNotification("Offer Published", `"${res.offer.title}" is now live in the Marketplace.`, "success");
  });

  // Theme & Layout Settings
  function toggleDarkMode(nextVal) {
    prefs.darkMode = nextVal;
    savePrefs(prefs);
    applyPreferences();
  }

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    toggleDarkMode(!prefs.darkMode);
  });

  document.getElementById("setting-dark-mode").addEventListener("change", (e) => {
    toggleDarkMode(e.target.checked);
  });

  document.getElementById("setting-compact-mode").addEventListener("change", (e) => {
    prefs.compactMode = e.target.checked;
    savePrefs(prefs);
    applyPreferences();
  });

  // Notification Popover & Mobile Menu
  const notifBtn = document.getElementById("notif-toggle-btn");
  const notifPop = document.getElementById("notif-popover");
  notifBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    notifPop.classList.toggle("open");
  });

  document.getElementById("clear-notifs-btn").addEventListener("click", () => {
    state.notifications = [];
    saveState(state);
    renderNotifications();
  });

  document.addEventListener("click", (e) => {
    if (!notifPop.contains(e.target) && !notifBtn.contains(e.target)) {
      notifPop.classList.remove("open");
    }
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    const drawer = document.getElementById("mobile-drawer");
    const open = drawer.classList.toggle("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", String(open));
  });

  // Refresh live countdowns every 20 seconds when on Sessions or Mentor Desk
  setInterval(() => {
    if (activeView === "sessions" || activeView === "mentor") {
      renderCurrentView();
    }
  }, 20000);

  // Initial Boot
  applyPreferences();
  renderCurrentView();
})();
