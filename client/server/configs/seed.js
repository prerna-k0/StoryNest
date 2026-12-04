import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

const initialBlogs = [
    {
        title: "how i (try to) stay productive as a chaotic girl",
        subTitle: "gentle routines, tiny checklists, and forgiving yourself on slow days",
        category: "Productivity",
        image: "/uploads/post-productivity.jpg",
        isPublished: true,
        description: `
            <h2>how i (try to) stay productive without burning out</h2>
            <p>If you have ever opened seventeen tabs, made a three-page to-do list, and then stared at your iced coffee for forty minutes—welcome, you are in the right place.</p>
            <h3>1. the rule of three</h3>
            <p>Instead of writing twenty tasks that make me feel behind before 9 a.m., I pick three small things that will genuinely move my day forward. Everything else is a bonus.</p>
            <h3>2. romanticize your workspace</h3>
            <ul>
                <li>Light a warm vanilla or sandalwood candle before opening your laptop.</li>
                <li>Keep a physical notebook nearby for random thoughts so they stop interrupting your focus.</li>
                <li>Put on a soft instrumental or rainy-day playlist.</li>
            </ul>
            <h3>3. embrace imperfect progress</h3>
            <p>Some days you check every box, and some days your biggest accomplishment is answering two emails and drinking water. Both count.</p>
        `
    },
    {
        title: "things that make my life better",
        subTitle: "little rituals, quiet evenings, and habits worth keeping",
        category: "Personal",
        image: "/uploads/post-personal.jpg",
        isPublished: true,
        description: `
            <h2>small things that quietly make every week softer</h2>
            <p>Lately I have been paying attention to the tiny everyday habits that instantly lift my mood without needing a big weekend trip or a total life overhaul.</p>
            <h3>evening window resets</h3>
            <p>Watching the sky turn peach-pink from the bedroom window while the city winds down reminds me that tomorrow is always a fresh start.</p>
            <h3>my current favorites</h3>
            <ul>
                <li>Making tea in my favorite speckled ceramic mug instead of rushing out the door.</li>
                <li>Putting my phone in another room for the first thirty minutes of the morning.</li>
                <li>Writing down one good memory from the day before going to sleep.</li>
            </ul>
            <p>Life does not have to be loud or perfectly curated to feel meaningful. Usually it is the quietest moments that stay with you.</p>
        `
    },
    {
        title: "how to romanticize your everyday life",
        subTitle: "turning ordinary tuesdays into moments you actually look forward to",
        category: "Lifestyle",
        image: "/uploads/post-lifestyle.jpg",
        isPublished: true,
        description: `
            <h2>making ordinary days feel a little more magical</h2>
            <p>Romanticizing your life is not about pretending everything is effortless—it is about noticing the beauty that is already sitting right in front of you.</p>
            <h3>curate a space that feels like you</h3>
            <p>Print out your favorite snapshots, tape up postcards that make you smile, and add a leafy green plant to your corner. Your surroundings shape how you feel more than you realize.</p>
            <h3>slow down the routine</h3>
            <ul>
                <li>Plate your breakfast nicely even when it is just toast and fruit.</li>
                <li>Take a ten-minute walk without podcasts just to notice the trees and sky.</li>
                <li>Keep a running album of golden-hour photos on your phone.</li>
            </ul>
            <p>You do not have to wait for a special occasion to enjoy your own life. Today is already worth celebrating.</p>
        `
    },
    {
        title: "understanding jwt authentication in mern apps",
        subTitle: "how stateless tokens keep modern full-stack web apps simple and secure",
        category: "Technical",
        image: "/uploads/post-productivity.jpg",
        isPublished: true,
        description: `
            <h2>how jwt authentication works under the hood</h2>
            <p>JSON Web Tokens (JWT) are one of the cleanest ways to handle authentication in a MERN stack application without storing session state in server memory.</p>
            <h3>1. login & token signing</h3>
            <p>When a user logs in with valid credentials, the Express server verifies the password using bcrypt and signs a compact token containing the user ID and role using a secret key.</p>
            <h3>2. protecting api routes</h3>
            <ul>
                <li>The React client stores the token and sends it in the Authorization header.</li>
                <li>An Express middleware verifies the token signature before reaching protected controllers.</li>
                <li>If valid, the decoded user info is attached to req.user for clean access control.</li>
            </ul>
            <p>Understanding this simple request lifecycle makes building and explaining full-stack auth in interviews effortless.</p>
        `
    },
    {
        title: "why local civic engagement matters more than ever",
        subTitle: "how city councils, school boards, and neighborhood votes shape daily life",
        category: "Politics",
        image: "/uploads/post-personal.jpg",
        isPublished: true,
        description: `
            <h2>looking beyond national headlines to local policy</h2>
            <p>National politics dominates social feeds, yet the policies that affect our daily commute, public parks, housing costs, and local libraries are decided right in our own neighborhoods.</p>
            <h3>1. where everyday decisions happen</h3>
            <p>City council meetings and municipal budgets determine transit routes, zoning rules, and community spaces—often with surprisingly small voter turnout.</p>
            <h3>2. simple ways to stay informed</h3>
            <ul>
                <li>Read your city's monthly council agenda summary over morning coffee.</li>
                <li>Support independent local journalism covering regional policy.</li>
                <li>Show up for local town halls or public comment sessions on issues you care about.</li>
            </ul>
            <p>Thoughtful civic participation does not require constant outrage—just steady, informed curiosity about the community you live in.</p>
        `
    },
    {
        title: "sunday reset checklist for an overwhelmed mind",
        subTitle: "a gentle 30-minute reset when life feels too loud",
        category: "Mental Health",
        image: "/uploads/post-hero.jpg",
        isPublished: true,
        description: `
            <h2>breathing room when your brain feels like 42 open tabs</h2>
            <p>When your mind is cluttered, even simple decisions feel heavy. Here is my zero-pressure Sunday reset that takes less than half an hour.</p>
            <ul>
                <li>Clear just one surface—your desk or nightstand—so your eyes have a calm spot to rest.</li>
                <li>Brain-dump every lingering worry onto scrap paper.</li>
                <li>Pick out tomorrow's outfit and queue your morning playlist.</li>
            </ul>
            <p>You do not need to fix everything tonight. Just give yourself a softer landing for Monday morning.</p>
        `
    },
    {
        title: "my cozy desk essentials & rainy day favorites",
        subTitle: "books, stationery, and warm drinks i keep reaching for",
        category: "Favorites",
        image: "/uploads/post-lifestyle.jpg",
        isPublished: true,
        description: `
            <h2>things sitting on my desk right now</h2>
            <p>People always ask what makes a cozy study or writing corner feel inviting. Honestly, it comes down to a few thoughtful staples you love using every day.</p>
            <ul>
                <li>A lay-flat cream journal that feels good to write in.</li>
                <li>Smooth 0.5mm black gel pens for messy lists and margin notes.</li>
                <li>An iced oat latte in the afternoon and chamomile tea after sunset.</li>
            </ul>
            <p>What is one item on your desk you could not live without? Tell me in the comments below!</p>
        `
    }
];

export const seedInitialData = async () => {
    try {
        const count = await Blog.countDocuments();
        if (count === 0) {
            const createdBlogs = await Blog.insertMany(initialBlogs);

            if (createdBlogs.length >= 3) {
                const parent = await Comment.create({
                    blog: createdBlogs[0]._id,
                    name: "Maya Lin",
                    content: "The rule of three honestly saved my mornings. Thank you for writing this!",
                    isApproved: true,
                });

                await Comment.insertMany([
                    {
                        blog: createdBlogs[0]._id,
                        name: "StoryNest",
                        content: "So glad it helped! Three doable tasks makes such a big difference.",
                        parentComment: parent._id,
                        isApproved: true,
                    },
                    {
                        blog: createdBlogs[1]._id,
                        name: "Elena Vance",
                        content: "Putting my phone in another room for 30 minutes changed everything for me.",
                        isApproved: true,
                    },
                    {
                        blog: createdBlogs[2]._id,
                        name: "Chloe Park",
                        content: "Love the aesthetic of this post! Going to print out some polaroids this weekend.",
                        isApproved: false,
                    }
                ]);
            }
            console.log("Initial StoryNest blogs & comments seeded");
            return;
        }

        // Ensure Technical & Politics sample posts are present if upgrading an existing DB
        const extraCategories = ["Technical", "Politics"];
        for (const cat of extraCategories) {
            const exists = await Blog.exists({ category: cat });
            if (!exists) {
                const sample = initialBlogs.find((b) => b.category === cat);
                if (sample) await Blog.create(sample);
            }
        }
    } catch (error) {
        console.log("Seed skipped or failed:", error.message);
    }
};
