import ironWill from "../../assets/images/ironWill.png";
import TvsM from "../../assets/images/tvsm.png";
import freshersCup from "../../assets/images/freshercup.jpeg";
import valorant from "../../assets/images/valoPoster.jpg";
import minecraft from "../../assets/images/minePoster.jpg";
import kickOffPoster from "../../assets/images/kickOffPoster.jpg";
import ValoBanner from "../../assets/images/Avanlance.png";
import bgmiBanner from "../../assets/images/bgmiBanner.jpg";
import crBanner from "../../assets/images/crBanner.jpg";
import kickoffBanner from "../../assets/images/kickoff.jpg";

const bannerInfo = [
    {
        bannerImg: ValoBanner,
        leftEventName: "Aval",
        rightEventName: "anche",
        nameEvent: "Avalanche",
        content:
            "Avalanche is an upcoming Valorant tournament scheduled in January, to be held in offline mode at IIT Indore. Further details will be revealed later.",
        isLive: false,
        gameDetails: [
            {
                property: "Team Size",
                value: "Five Players",
                icon: "fas fa-users",
            },
            {
                property: "Format",
                value: "Single Elimination till Playoffs",
                icon: "fas fa-trophy",
            },
            {
                property: "Game Mode",
                value: "5v5 Competitive",
                icon: "fas fa-gamepad",
            },
            {
                property: "Maps",
                value: "Current Competitive Map Pool",
                icon: "fas fa-map",
            },
        ],
    },
    {
        bannerImg: kickoffBanner,
        leftEventName: "Kick",
        rightEventName: "off",
        nameEvent: "Kickoff",
        content:
            "Kickoff is an upcoming FIFA tournament scheduled in January. The event will be held in offline mode at IIT Indore. Further details will be revealed later.",
        isLive: false,
        gameDetails: [
            {
                property: "Team Size",
                value: "1v1 or 2v2",
                icon: "fas fa-users",
            },
            {
                property: "Format",
                value: "Knockout or Group Stage",
                icon: "fas fa-trophy",
            },
            {
                property: "Game Mode",
                value: "Exhibition or Tournament",
                icon: "fas fa-gamepad",
            },
            {
                property: "Platform",
                value: "FIFA 23 on PS5 or Xbox",
                icon: "fas fa-map",
            },
        ],
    },
    {
        bannerImg: bgmiBanner,
        leftEventName: "BG",
        rightEventName: "MI",
        nameEvent: "Underdogs",
        content:
            "BGMI is a battle royale game, in which up to 100 players compete in a large-scale last man standing deathmatch. Each match starts with players parachuting from a plane onto one of the several maps.",
        isLive: false,
        gameDetails: [
            {
                property: "Team Size",
                value: "4 Players per Team",
                icon: "fas fa-users",
            },
            {
                property: "Format",
                value: "Points-based Ranking or League Format",
                icon: "fas fa-trophy",
            },
            {
                property: "Game Mode",
                value: "Classic or TDM",
                icon: "fas fa-gamepad",
            },
            {
                property: "Maps",
                value: "Erangel, Miramar",
                icon: "fas fa-map",
            },
        ],
    },
    {
        bannerImg: crBanner,
        leftEventName: "Clash",
        rightEventName: "Royale",
        nameEvent: "Royale Rampage",
        content:
            "Clash Royale is a real-time strategy video game developed and published by Supercell. The game combines elements from collectible card games, tower defense, and multiplayer online battle arena.",
        isLive: false,
        gameDetails: [
            { property: "Team Size", value: "1v1", icon: "fas fa-users" },
            {
                property: "Format",
                value: "Round Robin or Single Elimination",
                icon: "fas fa-trophy",
            },
            {
                property: "Game Mode",
                value: "Best of 3, Draft Mode",
                icon: "fas fa-gamepad",
            },
            {
                property: "Deck Restrictions",
                value: "No banned cards, Level Restrictions",
                icon: "fas fa-map",
            },
        ],
    },
];
const tournaments = [
    {
        img: ironWill,
        eventName: "Iron Will",
        content: "An intense Player Vs Player combat game",
        postLink: "https://www.instagram.com/p/DBOOWHgsX1o/",
        isPrevious: true,
        isUpcoming: false,
    },
    {
        img: TvsM,
        eventName: "IIT VS IIM",
        content:
            "IIT vs IIM is here! 🏆. Come watch the clash of legends in Tekken, Valorant, and FIFA. Don’t miss out on the action! ⚡",
        postLink: "https://www.instagram.com/p/DBnp6EmTH9C/",
        isPrevious: true,
        isUpcoming: false,
    },
    {
        img: freshersCup,
        eventName: "Fresher's Cup",
        content: "An action-packed BGMI tournament solely for the Freshers",
        postLink: "https://www.instagram.com/p/C-aLSYbTbEs/",
        isPrevious: true,
        isUpcoming: false,
    },
    {
        img: valorant, 
        eventName: "Avalanche",
        content:
            "Avalanche is an upcoming Valorant tournament scheduled in January.",
        postLink: null,
        isPrevious: false,
        isUpcoming: true,
    },
    {
        img: kickOffPoster,
        eventName: "Kickoff",
        content: "Lock and load for an adrenaline-pumping FIFA tournament.",
        postLink: null,
        isPrevious: false,
        isUpcoming: true,
    },
    {
        img: minecraft,
        eventName: "Cubewars",
        content: "Mine an extraordinary imagination and win the league.",
        postLink: null,
        isPrevious: false,
        isUpcoming: true,
    },
];

export { tournaments, bannerInfo };
