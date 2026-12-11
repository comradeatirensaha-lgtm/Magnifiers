
const SUPABASE_URL = "https://dspalwsqobirmfsvrpxx.supabase.co";
const SUPABASE_KEY = "sb_publishable_eAVq2c04_JIFnvPXzU0gJw_58HxPTOK";
const ADMIN_EMAIL = "comradeatirensaha@gmail.com";

let supabase;
let currentUser = null;
let currentMember = null;
let isAdmin = false;

document.addEventListener("DOMContentLoaded", async () => {
    initializeWebsite();

    const { createClient } = await import(
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

    await restoreSession();
});

function initializeWebsite() {
    initializePreloader();
    initializeNavigation();
    initializeSlider();
    initializeCounters();
    initializeContactForm();

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    initializeMemberPortal();
    initializeAdminPortal();
}

function initializePreloader() {
    const preloader = document.getElementById("preloader");
    const progressBar = document.getElementById("loaderProgress");

    if (!preloader) return;

    let finished = false;
    let progress = 0;

    const timer = setInterval(() => {
        progress = Math.min(progress + Math.random() * 18, 92);
        if (progressBar) {
            progressBar.style.width = progress + "%";
        }
    }, 120);

    function finish() {
        if (finished) return;
        finished = true;

        clearInterval(timer);
        clearTimeout(fallbackTimer);

        if (progressBar) {
            progressBar.style.width = "100%";
        }

        setTimeout(() => {
            preloader.classList.add("hide");
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
            preloader.style.pointerEvents = "none";
        }, 350);
    }

    const fallbackTimer = setTimeout(finish, 2500);

    if (document.readyState === "complete") {
        finish();
    } else {
        window.addEventListener("load", finish, { once: true });
    }

    window.addEventListener("pageshow", (event) => {
        if (event.persisted || document.readyState === "complete") {
            finish();
        }
    });
}


function initializeNavigation() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    if (!toggle || !nav) return;

    function closeMenu() {
        nav.classList.remove("open");
        toggle.textContent = "☰";
    }

    toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        nav.classList.toggle("open");
        toggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (
            nav.classList.contains("open") &&
            !nav.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });
}

function initializeSlider() {
    const hero = document.querySelector(".hero");
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");

    const next = document.getElementById("heroNext");
    const previous = document.getElementById("heroPrev");

    if (!slides.length) return;

    let current = 0;
    let timer;

    function showSlide(index) {
        slides[current].classList.remove("active");
        if (dots[current]) dots[current].classList.remove("active");

        current = (index + slides.length) % slides.length;

        slides[current].classList.add("active");
        if (dots[current]) dots[current].classList.add("active");
    }

    function start() {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 6000);
    }

    if (next) {
        next.addEventListener("click", () => {
            showSlide(current + 1);
            start();
        });
    }

    if (previous) {
        previous.addEventListener("click", () => {
            showSlide(current - 1);
            start();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            start();
        });
    });

    if (hero) {
        let touchStartX = 0;
        let touchStartY = 0;

        hero.addEventListener("touchstart", (event) => {
            if (!event.changedTouches.length) return;
            touchStartX = event.changedTouches[0].clientX;
            touchStartY = event.changedTouches[0].clientY;
        }, { passive: true });

        hero.addEventListener("touchend", (event) => {
            if (!event.changedTouches.length) return;
            const diffX = event.changedTouches[0].clientX - touchStartX;
            const diffY = event.changedTouches[0].clientY - touchStartY;

            if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
                showSlide(diffX < 0 ? current + 1 : current - 1);
                start();
            }
        }, { passive: true });
    }

    start();
}

function initializeCounters() {
    const counters = document.querySelectorAll(".counter");
    const section = document.querySelector(".stats-section");

    if (!section || !counters.length) return;

    let started = false;

    function runCounters() {
        if (started) return;
        started = true;

        counters.forEach(counter => {
            const target = Number(counter.dataset.target);
            const duration = 1800;
            const startTime = performance.now();

            function update(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(target * eased).toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(update);
        });
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                runCounters();
                observer.disconnect();
            }
        }, { threshold: 0.25 });

        observer.observe(section);
    } else {
        runCounters();
    }
}

function initializeContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all the fields.");
            return;
        }

        const whatsappNumber = "2348023455066";

        const text = "Hello Magnifiers Multipurpose Cooperative Society.\n\nName: " +
            name + "\nEmail: " + email + "\nSubject: " + subject + "\nMessage: " + message;

        window.open(
            "https://wa.me" + whatsappNumber + "?text=" + encodeURIComponent(text),
            "_blank",
            "noopener"
        );
        form.reset();
    });
}

function formatMoney(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showMessage(element, message, success = false) {
    if (!element) return;

    element.textContent = message;
    element.style.color = success ? "#167348" : "#b42318";
}

async function restoreSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) return;

    currentUser = data.session.user;

    if (document.body.dataset.page === "admin") {
        await verifyAdminSession();
    } else {
        await loadMemberProfile();
    }
}

function initializeMemberPortal() {
    const overlay = document.getElementById("portalOverlay");
    const close = document.getElementById("closePortal");

    const authSection = document.getElementById("authSection");
    const dashboard = document.getElementById("dashboardSection");

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (!authSection || !dashboard || !loginForm || !signupForm) return;

    function openPortal(showSignup = false) {
        if (overlay) {
            overlay.classList.add("show");
            document.body.classList.add("modal-open");
        }

        if (currentUser && currentMember) {
            displayDashboard(currentMember);
        } else if (showSignup) {
            showSignupForm();
        } else {
            showLoginForm();
        }
    }

    function closePortal() {
        if (overlay) {
            overlay.classList.remove("show");
            document.body.classList.remove("modal-open");
        }
    }

    function showLoginForm() {
        authSection.classList.remove("hidden");
        dashboard.classList.add("hidden");

        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

        showMessage(document.getElementById("authMessage"), "");
    }

    function showSignupForm() {
        authSection.classList.remove("hidden");
        dashboard.classList.add("hidden");

        signupForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
        signupTab.classList.add("active");
        loginTab.classList.remove("active");
        showMessage(document.getElementById("authMessage"), "");
    }
    document.querySelectorAll("[data-open-portal]").forEach(button => {
        button.addEventListener("click", () => {
            openPortal(button.hasAttribute("data-open-signup"));
        });
    });
    if (close) close.addEventListener("click", closePortal);
    if (overlay) {
        overlay.addEventListener("click", event => {
            if (event.target === overlay) closePortal();
        });
    }
    loginTab.addEventListener("click", showLoginForm);
    signupTab.addEventListener("click", showSignupForm);
    document.getElementById("goSignup").addEventListener("click", showSignupForm);
    document.getElementById("goLogin").addEventListener("click", showLoginForm);
    signupForm.addEventListener("submit", async event => {
        event.preventDefault();
        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const phone = document.getElementById("signupPhone").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("authMessage");
        const button = signupForm.querySelector('button[type="submit"]');
        if (password.length < 6) {
            showMessage(message, "Password must contain at least 6 characters.");
            return;
        }
        if (password !== confirmPassword) {
            showMessage(message, "Your passwords do not match.");
            return;
        }
        button.disabled = true;
        button.textContent = "Registering...";
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name,
                        phone: phone
                    }
                }
            });
            if (error) throw error;
            signupForm.reset();
            if (data.session) {
                currentUser = data.user;
                await loadMemberProfile();
                showMessage(message, "Registration successful.", true);
            } else {
                showMessage(
                    message,
                    "Registration received. Please check your email and confirm your account before logging in.",
                    true
                );
            }
        } catch (error) {
            showMessage(message, error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Submit Registration";
        }
    });
    loginForm.addEventListener("submit", async event => {
        event.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("authMessage");
        const button = loginForm.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = "Signing in...";
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if (error) throw error;
            currentUser = data.user;
            loginForm.reset();
            await loadMemberProfile();
        } catch (error) {
            showMessage(message, error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Login";
        }
    });
    document.getElementById("logoutBtn").addEventListener("click", async () => {
        await supabase.auth.signOut();
        currentUser = null;
        currentMember = null;
        dashboard.classList.add("hidden");
        authSection.classList.remove("hidden");
        showLoginForm();
    });
    if (document.body.dataset.page === "member") {
        if (new URLSearchParams(window.location.search).get("register") === "1") {
            showSignupForm();
        } else {
            showLoginForm();
        }
    }
}
async function loadMemberProfile() {
    if (!currentUser) return;
    const { data, error } = await supabase
        .from("members")
        .select("*")
        .eq("id", currentUser.id)
        .maybeSingle();
    if (error) {
        showMessage(
            document.getElementById("authMessage"),
            error.message
        );
        return;
    }
    if (!data) {
        showMessage(
            document.getElementById("authMessage"),
            "Your member profile could not be found. Please contact the administrator."
        );
        return;
    }
    currentMember = data;
    displayDashboard(data);
}
async function displayDashboard(member) {
    const authSection = document.getElementById("authSection");
    const dashboard = document.getElementById("dashboardSection");
    authSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    document.getElementById("memberName").textContent = member.full_name;
    document.getElementById("displayMembership").textContent = member.membership_number || "Pending";
    document.getElementById("displayEmail").textContent = member.email;
    document.getElementById("displayPhone").textContent = member.phone || "";
    document.getElementById("displayStatus").textContent = member.status;
    const pending = document.getElementById("pendingNotice");
    const rejected = document.getElementById("rejectedNotice");
    const records = document.getElementById("memberRecords");
    pending.classList.add("hidden");
    rejected.classList.add("hidden");
    records.classList.add("hidden");
    if (member.status === "Approved") {
        records.classList.remove("hidden");
        await loadMemberTransactions(member.id);
    } else if (member.status === "Rejected") {
        rejected.classList.remove("hidden");
    } else {
        pending.classList.remove("hidden");
    }
}
async function loadMemberTransactions(memberId) {
    const { data, error } = await supabase
        .from("member_transactions")
        .select("*")
        .eq("member_id", memberId)
        .order("transaction_date", { ascending: false });
    if (error) {
        console.error("Transaction error:", error.message);
        return;
    }
    const transactions = data || [];
    const totals = {
        savings: 0,
        loans: 0,
        dividends: 0
    };
    const histories = {
        savings: [],
        loans: [],
        dividends: []
    };
    transactions.forEach(record => {
        const type = record.transaction_type;
        if (totals[type] !== undefined) {
            totals[type] += Number(record.amount);
            histories[type].push(record);
        }
    });
    document.getElementById("savingsAmount").textContent =
        formatMoney(totals.savings);
    document.getElementById("loanAmount").textContent =
        formatMoney(totals.loans);
    document.getElementById("dividendAmount").textContent =
        formatMoney(totals.dividends);
    renderHistory("savingsHistory", histories.savings);
    renderHistory("loanHistory", histories.loans);
    renderHistory("dividendHistory", histories.dividends);
}
function renderHistory(elementId, records) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";

    if (!records.length) {
        const empty = document.createElement("p");
        empty.className = "empty-history";
        empty.textContent = "No records have been added yet.";
        container.appendChild(empty);
        return;
    }

    records.forEach(record => {
        const entry = document.createElement("div");
        entry.className = "history-entry";

        const left = document.createElement("div");

        const desc = document.createElement("strong");
        desc.textContent = record.description || "";

        const br = document.createElement("br");

        const date = document.createElement("span");
        date.textContent = record.transaction_date || "";

        left.appendChild(desc);
        left.appendChild(br);
        left.appendChild(date);

        const amount = document.createElement("strong");
        amount.textContent = formatMoney(record.amount);

        entry.appendChild(left);
        entry.appendChild(amount);
        container.appendChild(entry);
    });
}

function initializeAdminPortal() {
    const overlay = document.getElementById("adminOverlay");
    const open = document.getElementById("openAdmin");
    const close = document.getElementById("closeAdmin");
    const loginSection = document.getElementById("adminLoginSection");
    const panel = document.getElementById("adminPanel");
    const form = document.getElementById("adminLoginForm");
    if (!loginSection || !panel || !form) return;
    if (overlay && open) {
        open.addEventListener("click", () => {
            overlay.classList.add("show");
            document.body.classList.add("modal-open");
            loginSection.classList.remove("hidden");
            panel.classList.add("hidden");
            showMessage(document.getElementById("adminLoginMessage"), "");
        });
        if (close) close.addEventListener("click", closeAdminWindow);
        overlay.addEventListener("click", event => {
            if (event.target === overlay) closeAdminWindow();
        });
    }
    form.addEventListener("submit", async event => {
        event.preventDefault();
        const password = document.getElementById("adminPassword").value;
        const message = document.getElementById("adminLoginMessage");
        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = "Checking...";
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: ADMIN_EMAIL,
                password
            });
            if (error) throw error;
            currentUser = data.user;
            const { data: admin, error: adminError } = await supabase
                .from("admin_users")
                .select("user_id")
                .eq("user_id", currentUser.id)
                .maybeSingle();
            if (adminError) throw adminError;
            if (!admin) {
                await supabase.auth.signOut();
                currentUser = null;
                throw new Error("This account does not have administrator permission.");
            }
            isAdmin = true;
            form.reset();
            loginSection.classList.add("hidden");
            panel.classList.remove("hidden");
            await loadAdminDashboard();
        } catch (error) {
            showMessage(message, error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Access Dashboard";
        }
    });
    const logoutButton = document.getElementById("adminLogout");
    if (logoutButton) {
        logoutButton.addEventListener("click", async () => {
            await supabase.auth.signOut();
            currentUser = null;
            currentMember = null;
            isAdmin = false;
            panel.classList.add("hidden");
            loginSection.classList.remove("hidden");
            if (overlay) {
                closeAdminWindow();
            } else {
                showMessage(
                    document.getElementById("adminLoginMessage"),
                    "You have been signed out.",
                    true
                );
            }
        });
    }
}
async function verifyAdminSession() {
    const loginSection = document.getElementById("adminLoginSection");
    const panel = document.getElementById("adminPanel");
    if (!loginSection || !panel || !currentUser) return;
    const { data: admin, error } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", currentUser.id)
        .maybeSingle();
    if (error || !admin) {
        isAdmin = false;
        loginSection.classList.remove("hidden");
        panel.classList.add("hidden");
        if (error) {
            showMessage(document.getElementById("adminLoginMessage"), error.message);
        }
        return;
    }
    isAdmin = true;
    loginSection.classList.add("hidden");
    panel.classList.remove("hidden");
    await loadAdminDashboard();
}
function closeAdminWindow() {
    const overlay = document.getElementById("adminOverlay");
    if (overlay) overlay.classList.remove("show");
    document.body.classList.remove("modal-open");
}
async function loadAdminDashboard() {
    if (!isAdmin || !document.getElementById("adminPanel")) return;
    const { data: members, error } = await supabase
        .from("members")
        .select("*")
        .order("created_at", { ascending: false });
    if (error) {
        alert("Could not load members: " + error.message);
        return;
    }
    const allMembers = members || [];
    const pending = allMembers.filter(member =>
        member.status === "Pending Approval"
    );
    const approved = allMembers.filter(member =>
        member.status === "Approved"
    );
    document.getElementById("adminTotalMembers").textContent =
        allMembers.length;
    document.getElementById("adminPendingMembers").textContent =
        pending.length;
    document.getElementById("adminApprovedMembers").textContent =
        approved.length;
    renderPendingMembers(pending);
    populateApprovedMembers(approved);
}
function renderPendingMembers(members) {
    const container = document.getElementById("pendingMembersList");
    container.innerHTML = "";

    if (!members.length) {
        const empty = document.createElement("p");
        empty.className = "empty-history";
        empty.textContent = "There are no pending applications.";
        container.appendChild(empty);
        return;
    }

    members.forEach(member => {
        const card = document.createElement("div");
        card.className = "pending-member";

        const name = document.createElement("h4");
        name.textContent = member.full_name || "";

        const email = document.createElement("p");
        email.textContent = "Email: " + (member.email || "");

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + (member.phone || "");

        const membership = document.createElement("p");
        membership.textContent = "Membership ID: " + (member.membership_number || "");

        const actions = document.createElement("div");
        actions.className = "member-actions";

        const approveBtn = document.createElement("button");
        approveBtn.className = "approve-btn";
        approveBtn.textContent = "Approve";
        approveBtn.addEventListener("click", async () => {
            await updateMemberStatus(member.id, "Approved");
        });

        const rejectBtn = document.createElement("button");
        rejectBtn.className = "reject-btn";
        rejectBtn.textContent = "Reject";
        rejectBtn.addEventListener("click", async () => {
            if (!confirm("Are you sure you want to reject this application?")) {
                return;
            }
            await updateMemberStatus(member.id, "Rejected");
        });

        actions.appendChild(approveBtn);
        actions.appendChild(rejectBtn);

        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(phone);
        card.appendChild(membership);
        card.appendChild(actions);

        container.appendChild(card);
    });
}

function populateApprovedMembers(members) {
    const select = document.getElementById("adminMemberSelect");
    select.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Choose a member";
    select.appendChild(defaultOption);

    members.forEach(member => {
        const option = document.createElement("option");
        option.value = member.id;
        option.textContent = member.full_name + " (" + member.membership_number + ")";
        select.appendChild(option);
    });
}
document.addEventListener("change", event => {
    if (event.target.id !== "adminMemberSelect") return;
    const select = event.target;
    const info = document.getElementById("selectedMemberInfo");
    if (!select.value) {
        info.textContent = "";
        return;
    }
    info.textContent = "Selected member: " +
        select.options[select.selectedIndex].textContent;
});
document.addEventListener("submit", async event => {
    if (event.target.id !== "recordForm") return;
    event.preventDefault();
    if (!isAdmin) {
        alert("Administrator access is required.");
        return;
    }
    const memberId = document.getElementById("adminMemberSelect").value;
    const type = document.getElementById("recordType").value;
    const amount = Number(document.getElementById("recordAmount").value);
    const description = document.getElementById("recordDescription").value.trim();
    const date = document.getElementById("recordDate").value;
    const message = document.getElementById("recordMessage");
    if (!memberId || !description || !date || !Number.isFinite(amount) || amount <= 0) {
        showMessage(message, "Please complete all fields correctly.");
        return;
    }
    const { error } = await supabase
        .from("member_transactions")
        .insert({
            member_id: memberId,
            transaction_type: type,
            amount,
            description,
            transaction_date: date
        });
    if (error) {
        showMessage(message, error.message);
        return;
    }
    event.target.reset();
    document.getElementById("selectedMemberInfo").textContent = "";
    showMessage(message, "Member financial record saved successfully.", true);
    await loadAdminDashboard();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        const portal = document.getElementById("portalOverlay");
        const admin = document.getElementById("adminOverlay");
        if (portal) portal.classList.remove("show");
        if (admin) admin.classList.remove("show");
        document.body.classList.remove("modal-open");
    }
});