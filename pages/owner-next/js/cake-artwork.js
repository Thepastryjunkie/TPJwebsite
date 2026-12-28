/* Original realistic Cake Builder artwork compositor, shared by public builder and private owner canvas. No storage, payment, submission or network calls other than artwork image loading. */
window.TPJCakeArtwork=(()=>{'use strict';
function defaultProducts(){return {
    "round-4": {
        name: '4" Mini Indulgence Cake',
        shape: "round",
        size: '4"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 125,
        tallPrice: 145,
        standardServings: "4–6",
        tallServings: "6–8",
        allowsExtraLayer: true
    },

    "round-6": {
        name: '6" Sweet Tooth Cake',
        shape: "round",
        size: '6"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 185,
        tallPrice: 215,
        standardServings: "8–12",
        tallServings: "12–18",
        allowsExtraLayer: true
    },

    "round-8": {
        name: '8" Party Starter Cake',
        shape: "round",
        size: '8"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 245,
        tallPrice: 285,
        standardServings: "16–20",
        tallServings: "20–28",
        allowsExtraLayer: true
    },

    "round-9": {
        name: '9" Main Event Cake',
        shape: "round",
        size: '9"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 310,
        tallPrice: 350,
        standardServings: "24–30",
        tallServings: "30–38",
        allowsExtraLayer: true
    },

    "round-10": {
        name: '10" Celebration Crowd Cake',
        shape: "round",
        size: '10"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 385,
        tallPrice: 425,
        standardServings: "32–40",
        tallServings: "40–50",
        allowsExtraLayer: true
    },

    "heart-5-bento": {
        name: '5" Sweetheart Bento Box',
        shape: "heart",
        size: '5"',
        standardLayers: 1,
        tallLayers: 1,
        standardPrice: 145,
        tallPrice: 145,
        standardServings: "2–4",
        tallServings: "2–4",
        allowsExtraLayer: false
    },

    "heart-5-tall": {
        name: '5" Tall Heart Cake',
        shape: "heart",
        size: '5"',
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 155,
        tallPrice: 155,
        standardServings: "4–6",
        tallServings: "4–6",
        allowsExtraLayer: false
    },

    "heart-6": {
        name: '6" Love at First Bite Heart Cake',
        shape: "heart",
        size: '6"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 200,
        tallPrice: 230,
        standardServings: "8–12",
        tallServings: "12–18",
        allowsExtraLayer: true
    },

    "heart-9": {
        name: '9" Whole Lotta Love Heart Cake',
        shape: "heart",
        size: '9"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 335,
        tallPrice: 375,
        standardServings: "20–26",
        tallServings: "26–34",
        allowsExtraLayer: true
    },

    "star-8": {
        name: '8" Superstar Cake',
        shape: "star",
        size: '8"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 265,
        tallPrice: 305,
        standardServings: "16–20",
        tallServings: "20–28",
        allowsExtraLayer: true
    },

    "tier-4-6-standard": {
        name: '4" + 6" Two-Tier Cake',
        shape: "tier",
        size: '4" + 6"',
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 300,
        tallPrice: 300,
        standardServings: "12–18",
        tallServings: "12–18",
        heightLabel: "Standard Tiers",
        structureLabel: "2 layers per tier",
        previewFile: "TPJ-Asset-007-Blank-Two-Tier-4in-6in-Cake.png",
        previewKey: "tier",
        allowsExtraLayer: false
    },

    "tier-4-6-tall": {
        name: '4" Tall + 6" Tall Two-Tier Cake',
        shape: "tier",
        size: '4" + 6" Tall',
        standardLayers: 3,
        tallLayers: 3,
        standardPrice: 360,
        tallPrice: 360,
        standardServings: "18–26",
        tallServings: "18–26",
        heightLabel: "Tall Tiers",
        structureLabel: "3 layers per tier",
        previewFile: "TPJ-Asset-013-Blank-Tall-Two-Tier-4in-6in-Cake.png",
        previewKey: "tallTier",
        allowsExtraLayer: false
    },

    "cupcakes-4": {
        name: "4 Gourmet Cupcakes",
        shape: "cupcakes",
        size: "4 Count",
        standardLayers: 0,
        tallLayers: 0,
        standardPrice: 20,
        tallPrice: 20,
        standardServings: "4 cupcakes",
        tallServings: "4 cupcakes",
        cupcakeCount: 4,
        heightLabel: "4 Count",
        structureLabel: "4 individually decorated cupcakes",
        previewFile: "TPJ-Asset-028-Blank-4-Count-Cupcake-Box.png",
        previewKey: "cupcakes4",
        allowsExtraLayer: false
    },

    "cupcakes-8": {
        name: "8 Gourmet Cupcakes",
        shape: "cupcakes",
        size: "8 Count",
        standardLayers: 0,
        tallLayers: 0,
        standardPrice: 40,
        tallPrice: 40,
        standardServings: "8 cupcakes",
        tallServings: "8 cupcakes",
        cupcakeCount: 8,
        heightLabel: "8 Count",
        structureLabel: "8 individually decorated cupcakes",
        previewFile: "TPJ-Asset-029-Blank-8-Count-Cupcake-Box.png",
        previewKey: "cupcakes8",
        allowsExtraLayer: false
    },

    "cupcakes-12": {
        name: "12 Gourmet Cupcakes",
        shape: "cupcakes",
        size: "12 Count",
        standardLayers: 0,
        tallLayers: 0,
        standardPrice: 60,
        tallPrice: 60,
        standardServings: "12 cupcakes",
        tallServings: "12 cupcakes",
        cupcakeCount: 12,
        heightLabel: "12 Count",
        structureLabel: "12 individually decorated cupcakes",
        previewFile: "TPJ-Asset-030-Blank-12-Count-Cupcake-Box.png",
        previewKey: "cupcakes12",
        allowsExtraLayer: false
    },

    "square-6": {
        name: '6" Square Cake',
        shape: "square",
        size: '6"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 195,
        tallPrice: 225,
        standardServings: "10–14",
        tallServings: "14–18",
        allowsExtraLayer: true
    },

    "square-8": {
        name: '8" Square Cake',
        shape: "square",
        size: '8"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 265,
        tallPrice: 305,
        standardServings: "20–26",
        tallServings: "28–36",
        allowsExtraLayer: true
    },

    "square-10": {
        name: '10" Square Cake',
        shape: "square",
        size: '10"',
        standardLayers: 2,
        tallLayers: 3,
        standardPrice: 365,
        tallPrice: 425,
        standardServings: "38–50",
        tallServings: "50–65",
        allowsExtraLayer: true
    },

    "sheet-half": {
        name: "1/2 Sheet Cake",
        shape: "sheet",
        size: "1/2 Sheet",
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 245,
        tallPrice: 245,
        standardServings: "40–50",
        tallServings: "40–50",
        allowsExtraLayer: false
    },

    "sheet-full": {
        name: "Full Sheet Cake",
        shape: "sheet",
        size: "Full Sheet",
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 385,
        tallPrice: 385,
        standardServings: "70–90",
        tallServings: "70–90",
        allowsExtraLayer: false
    },

    "number-letter-single": {
        name: "Single Number / Letter Cake",
        shape: "numberLetter",
        size: "Single",
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 185,
        tallPrice: 185,
        standardServings: "15–20",
        tallServings: "15–20",
        characterCount: 1,
        allowsExtraLayer: false
    },

    "number-letter-double": {
        name: "Double Number / Letter Cake",
        shape: "numberLetter",
        size: "Double",
        standardLayers: 2,
        tallLayers: 2,
        standardPrice: 335,
        tallPrice: 335,
        standardServings: "30–40",
        tallServings: "30–40",
        characterCount: 2,
        allowsExtraLayer: false
    }
};}
function defaultState(){return {
    currentStep: 1,
    highestUnlockedStep: 1,

    occasion: "",
    otherOccasion: "",
    eventDate: "",
    fulfillmentDate: "",
    guestCount: 0,
    stepTwoConfirmed: {
    shape: false,
    coverage: false,
    size: false,
    height: false,
    boardStyle: false,
    boardColor: false
},

    cakeShape: "round",
    cakeProductId: "round-6",
    bentoCupcakeCount: 4,
    isTall: false,
    fondantEnabled: false,
    numberLetterKind: "number",
    numberCakeFirst: "0",
    numberCakeSecond: "1",
    letterCakeText: "A",
    numberLetterStyle: "",

    cakeFlavor: "",
    customCakeFlavor: "",

    buttercreamStyle: "",
    buttercreamFlavor: "",

    cakeFilling: "",
    customFilling: "",
    premiumFillings: [],

mainCakeColor: "original",
customMainColor: "#F7B6D2",
mainCakeUsesCustomShade: false,

accentColor: "original",

cakeBorderStyle: "",
ruffleUnderlay: false,
cakeBorderPlacement: "both",
cakeBorderColor: "original",
cakeBorderUsesCustomShade: false,
customCakeBorderColor: "#F5B8D2",
cakeBorderShadeIntensity: 50,

cakeBorderBottomColor: "original",
cakeBorderBottomUsesCustomShade: false,
customCakeBorderBottomColor: "#F5B8D2",
cakeBorderBottomShadeIntensity: 50,
cakeBorderSprinkles: false,
cakeBorderSprinklePlacement: "both",
cakeBorderSprinkleColor: "#F7B6D2",

finishAccentOne: "original",
finishAccentTwo: "original",

cakeFinish: "",
cakeCoverage: "full",

tierTopColor: "original",
tierBottomColor: "original",

characterOneColor: "original",
characterTwoColor: "original",

cakeBoardStyle: "round",
cakeBoardColor: "#FFFFFF",
matchBoardToCakePalette: false,
matchedBoardColor: "#F7B6D2",
matchedBoardUsesCustomShade: false,
customMatchedBoardColor: "#F7B6D2",

cupcakeLinerStyle: "paper",
cupcakeFrostingStyle: "",
cupcakeLinerColor: "original",
cupcakeFrostingColor: "original",
cupcakeFrostingUsesCustomShade: false,
customCupcakeFrostingColor: "#F7B6D2",

decorations: [],

decorationQuantities: {
    ribbonDecoration: 4,
    butterfliesDecoration: 5,
    flowersDecoration: 1,
    cherriesDecoration: 6,
    macaronsDecoration: 6,
    discoBallsDecoration: 3
},
flowerSource: "",
flowerMaterial: "",

bowColor: "original",
butterflyColor: "original",
macaronColor: "original",
cherryColor: "original",
cherryGlitter: "No",

dripChocolateType: "Milk Chocolate",
whiteChocolateColored: "No",
whiteChocolateDripColor: "#F7B6D2",
dripColor: "#84563C",

pearlColor:"original",

flowerColor: "original",
flowerType: "",
customFlowerType: "",
metallicLeafType: "Gold",
cakeTopperEnabled: false,
    topperType: "",
    topperPrice: 0,
    topperWording: "",

extraCustomization: {},
    extras: [],
    quantityExtras: [],

    inspirationFiles: [],

  edibleImageEnabled: false,
edibleImageQuantity: 1,
edibleImages: [],
edibleImageFile: null,
edibleImageUrl: "",
edibleImagePlacement: "front",
edibleImageTier: "bottom",
edibleImageShape: "original",
edibleImageScale: 70,
edibleImageX: 0,
edibleImageY: 0,
edibleImageRotation: 0,

toyFigurineEnabled: false,
toyFigurineDetails: "",
sculptedPiecesEnabled: false,
sculptedPiecesDetails: "",

    cakeNameText: "",
    cakeAgeText: "",
    cakeWording: "",
    cakeTheme: "",
    cakeVision: "",
    mustHaveDetails: "",
    doNotInclude: "",

    customerName: "",
    customerPhone: "",
    customerEmail: "",
    preferredContactMethod: "",

    fulfillmentMethod: "",
    fulfillmentTime: "",
    deliveryStreet: "",
    deliveryCity: "",
    deliveryState: "Texas",
    deliveryZip: "",
    deliveryMiles: 0,

    customerBudget: "",

    rushFee: 0,
    deliveryFee: 0
};}
function create({document,builderState,cakeProducts,realisticCakeCanvas,finalAssetRoot}){
const getElement=selector=>document.querySelector(selector),getElements=selector=>Array.from(document.querySelectorAll(selector));
function clampNumber(value, minimum, maximum) {
    return Math.min(
        maximum,
        Math.max(minimum, value)
    );
}

const cakeAssetVersion =
    "?v=tpj-assets-20260909-1";

const sprinkleAssetVersion =
    "?v=tpj-sprinkles-20260827-2";

const cakeAssetMap = {
    round: { standard: "TPJ-Asset-001-Blank-Round-Cake.png", tall: "TPJ-Asset-009-Blank-Tall-Round-3-Layer-Cake.png", key: "round", tallKey: "tallRound" },
    heart: { standard: "TPJ-Asset-002-Blank-Heart-Cake.png", tall: "TPJ-Asset-010-Blank-Tall-Heart-3-Layer-Cake.png", key: "heart", tallKey: "tallHeart" },
    star: { standard: "TPJ-Asset-003-Blank-Star-Cake.png", tall: "TPJ-Asset-012-Blank-Tall-Star-3-Layer-Cake.png", key: "star", tallKey: "tallStar" },
    square: { standard: "TPJ-Asset-004-Blank-Square-Cake.png", tall: "TPJ-Asset-011-Blank-Tall-Square-3-Layer-Cake.png", key: "square", tallKey: "tallSquare" }
};

const sheetAssetMap = {
    "sheet-half": {
        file: "TPJ-Asset-005-Blank-Half-Sheet-Cake.png",
        key: "halfSheet"
    },
    "sheet-full": {
        file: "TPJ-Asset-006-Blank-Full-Sheet-Cake.png",
        key: "fullSheet"
    }
};

const numberCakeAssetMap = {
    "0": ["TPJ-Asset-014-Blank-Number-0-Cake.png", "number0"],
    "1": ["TPJ-Asset-015-Blank-Number-1-Cake.png", "number1"],
    "2": ["TPJ-Asset-016-Blank-Number-2-Cake.png", "number2"],
    "3": ["TPJ-Asset-017-Blank-Number-3-Cake.png", "number3"],
    "4": ["TPJ-Asset-018-Blank-Number-4-Cake.png", "number4"],
    "5": ["TPJ-Asset-019-Blank-Number-5-Cake.png", "number5"],
    "6": ["TPJ-Asset-020-Blank-Number-6-Cake.png", "number6"],
    "7": ["TPJ-Asset-021-Blank-Number-7-Cake.png", "number7"],
    "8": ["TPJ-Asset-022-Blank-Number-8-Cake.png", "number8"],
    "9": ["TPJ-Asset-023-Blank-Number-9-Cake.png", "number9"]
};

const boardAssetMap = {
    round: {
        white: "TPJ-Board-Round-White.png",
        black: "TPJ-Board-Round-Black.png",
        silver: "TPJ-Board-Round-Silver.png",
        gold: "TPJ-Board-Round-Gold.png",
        mask: "TPJ-Board-Round-Mask.png"
    },

    square: {
        white: "TPJ-Board-Square-White.png",
        black: "TPJ-Board-Square-Black.png",
        silver: "TPJ-Board-Square-Silver.png",
        gold: "TPJ-Board-Square-Gold.png",
        mask: "TPJ-Board-Square-Mask.png"
    },

    rectangleHorizontal: {
        white: "TPJ-Board-Rectangle-White.png",
        black: "TPJ-Board-Rectangle-Black.png",
        silver: "TPJ-Board-Rectangle-Silver.png",
        gold: "TPJ-Board-Rectangle-Gold.png",
        mask: "TPJ-Board-Rectangle-Mask.png"
    },

    letterNumber: {
        white: "TPJ-Board-Number-Letter-Double-White.png",
        black: "TPJ-Board-Number-Letter-Double-Black.png",
        silver: "TPJ-Board-Number-Letter-Double-Silver.png",
        gold: "TPJ-Board-Number-Letter-Double-Gold.png",
        mask: "TPJ-Board-Number-Letter-Double-Mask.png"
    }
};

function getForcedBoardKey(
    product = getSelectedCakeProduct()
) {
    if (
        product.shape !==
        "numberLetter"
    ) {
        return null;
    }

    return product.characterCount === 2
        ? "letterNumber"
        : "square";
}

function getResolvedBoardKey(
    product = getSelectedCakeProduct()
) {
    return (
        getForcedBoardKey(product) ||
        builderState.cakeBoardStyle
    );
}

function getDirectBoardAssetKeyForColor(
    colorValue
) {
    const normalized =
        String(colorValue || "")
            .trim()
            .toUpperCase();

    switch (normalized) {
        case "#FFFFFF":
        case "#FFFDFC":
            return "white";

        case "#24201F":
            return "black";

        case "#C9C9C7":
            return "silver";

        case "#C7A14A":
        case "#D4A934":
            return "gold";

        default:
            return null;
    }
}

function getBoardRenderAsset(
    boardKey,
    colorValue
) {
    const assets =
        boardAssetMap[boardKey] ||
        boardAssetMap.round;


    /*
        MATCH BOARD TO CAKE PALETTE

        Always use the WHITE board as
        the artwork base, then recolor
        it through that board's mask.
    */
    if (
        builderState
            .matchBoardToCakePalette
    ) {
        return {
            mode: "recolor",
            imageFile: assets.white,
            maskFile: assets.mask
        };
    }


    /*
        NORMAL BOARD COLOR SELECTION

        White / Black / Silver / Gold
        use their real exported artwork.
    */
    const directKey =
        getDirectBoardAssetKeyForColor(
            colorValue
        );

    if (
        directKey &&
        assets[directKey]
    ) {
        return {
            mode: "direct",
            imageFile:
                assets[directKey],
            maskFile: null
        };
    }


    /*
        Anything without its own export,
        such as Natural / Kraft,
        also uses WHITE + MASK.
    */
    return {
        mode: "recolor",
        imageFile: assets.white,
        maskFile: assets.mask
    };
}

const boardArtworkAdjustments = {
round: {
    default: { x: 0, y: 0, scale: 1 },

    white: {
        x: 0,
        y: 0,
        scale: 1
    },

    silver: {
        x: 0,
        y: 120,
        scale: 1
    },

    gold: {
        x: 0,
        y: 0,
        scale: 1
    },

    black: {
        x: 0,
        y: 75,
        scale: 1
    },

    recolor: {
        x: 0,
        y: 0,
        scale: 1
    },

    match: {
        x: 0,
        y: 0,
        scale: 1
    }
},

square: {
    default: { x: 0, y: 0, scale: 1 },

    white: {
        x: 0,
        y: 0,
        scale: 1.08
    },

    silver: {
        x: 0,
        y: 0,
        scale: 1.08
    },

    gold: {
        x: 0,
        y: 0,
        scale: 1
    },

    black: {
        x: 0,
        y: 0,
        scale: 1.08
    },

    recolor: {
        x: 0,
        y: 0,
        scale: 1.08
    },

    match: {
        x: 0,
        y: 0,
        scale: 1.08
    }
},
    rectangleHorizontal: {
        default: { x: 0, y: 0, scale: 1 },
        white:   { x: 0, y: 0, scale: 1 },
        silver:  { x: 0, y: 0, scale: 1 },
        gold:    { x: 0, y: 0, scale: 1 },
        black:   { x: 0, y: 0, scale: 1 },
        recolor: { x: 0, y: 0, scale: 1 },
        match:   { x: 0, y: 0, scale: 1 }
    },

letterNumber: {
    default: { x: 0, y: 0, scale: 1 },

    white: {
        x: 0,
        y: 0,
        scale: 1
    },

    silver: {
        x: 0,
        y: 30,
        scale: 1
    },

    gold: {
        x: 0,
        y: -50,
        scale: 1.08
    },

    black: {
        x: 0,
        y: -8,
        scale: 1.10
    },

    recolor: {
        x: 0,
        y: 0,
        scale: 1
    },

    match: {
        x: 0,
        y: 0,
        scale: 1
    }
}
};

const boardSceneAdjustments = {
    doubleNumberLetter: {
        letterNumber: {
            x: 0,
            y: 40,
            scale: 1
        }
    }
};

function getBoardArtworkVariant(
    boardRenderAsset,
    effectiveBoardColor
) {
    if (
        builderState.matchBoardToCakePalette
    ) {
        return "match";
    }

    if (
        boardRenderAsset.mode === "direct"
    ) {
        return (
            getDirectBoardAssetKeyForColor(
                effectiveBoardColor
            ) ||
            "default"
        );
    }

    return "recolor";
}

function getBoardSceneKey(
    product,
    previewEntries
) {
    if (
        product.shape === "numberLetter"
    ) {
        return product.characterCount === 2
            ? "doubleNumberLetter"
            : "singleNumberLetter";
    }

    return (
        previewEntries?.[0]?.key ||
        product.shape ||
        "default"
    );
}

function getBoardDrawBox(
    boardKey,
    boardVariant,
    sceneKey,
    boardYOffset = 0
) {
        /*
        Special fit only for Standard Round and Tall Round
        cakes using the Square board.

        These measurements come from the actual visible
        pixels inside each 1254 × 1254 exported board.
    */
    if (
        boardKey === "square" &&
        (
            sceneKey === "round" ||
            sceneKey === "tallRound"
        )
    ) {
        const squareBoardVisibleBounds = {
            white: {
                left: 60,
                right: 1145,
                bottom: 1254
            },

            silver: {
                left: 87,
                right: 1134,
                bottom: 1226
            },

            gold: {
                left: 87,
                right: 1131,
                bottom: 1233
            },

            black: {
                left: 87,
                right: 1131,
                bottom: 1253
            },

            recolor: {
                left: 60,
                right: 1145,
                bottom: 1254
            },

            match: {
                left: 60,
                right: 1145,
                bottom: 1254
            },

            default: {
                left: 60,
                right: 1145,
                bottom: 1254
            }
        };

        const bounds =
            squareBoardVisibleBounds[boardVariant] ||
            squareBoardVisibleBounds.default;

        const scale = 1;

        const visibleCenterX =
            (
                bounds.left +
                bounds.right
            ) / 2;

        return {
            x:
                realisticCakeCanvas.width / 2 -
                visibleCenterX * scale,

            y:
                realisticCakeCanvas.height -
                16 -
                bounds.bottom * scale,

            width:
                realisticCakeCanvas.width *
                scale,

            height:
                realisticCakeCanvas.height *
                scale
        };
    }
    const artworkGroup =
        boardArtworkAdjustments[boardKey] ||
        {};

    const artworkAdjustment =
        artworkGroup[boardVariant] ||
        artworkGroup.default ||
        {
            x: 0,
            y: 0,
            scale: 1
        };

    const sceneGroup =
        boardSceneAdjustments[sceneKey] ||
        {};

    const sceneAdjustment =
        sceneGroup[boardKey] ||
        sceneGroup.default ||
        {
            x: 0,
            y: 0,
            scale: 1
        };

    const scale =
        artworkAdjustment.scale *
        sceneAdjustment.scale;

    const width =
        realisticCakeCanvas.width *
        scale;

    const height =
        realisticCakeCanvas.height *
        scale;

    return {
        x:
            (
                realisticCakeCanvas.width -
                width
            ) / 2 +
            artworkAdjustment.x +
            sceneAdjustment.x,

        y:
            boardYOffset +
            (
                realisticCakeCanvas.height -
                height
            ) / 2 +
            artworkAdjustment.y +
            sceneAdjustment.y,

        width,
        height
    };
}

const cakePlacements = {
    round: {
    round: [118.1462, 153.004, 0.810277],
    square: [175.6166, 127, 0.718649],
    rectangleHorizontal: [118.1462, -106.996, 0.810277]
},
    heart: { round:[145.5955,166.2172,.76779], square:[157.3371,182.0412,.749064], rectangleHorizontal:[145.5955,-93.7828,.76779] },
    star: { round:[161.04,221.6379,.746133], square:[172.4049,236.1101,.727934], rectangleHorizontal:[161.04,-38.3621,.746133] },
    tallRound: {
    round: [55.9934, -65.7743, 0.90708],
    square: [107.6970, -100, 0.824618],
    rectangleHorizontal: [55.9934, -325.7743, 0.90708]
},
    tallHeart: { round:[130.8091,93.2498,.790743], square:[142.9113,110.8534,.771456], rectangleHorizontal:[130.8091,-166.7502,.790743] },
    tallStar: { round:[126.8638,96.3035,.797665], square:[139.0623,113.8327,.77821], rectangleHorizontal:[126.8638,-163.6965,.797665] },
    square: { square:[157.597,200.0746,.746269], rectangleHorizontal:[145.8619,-75.2985,.764925] },
  tallSquare: {
    square: [54, -35, 0.90],
    rectangleHorizontal: [54, -290, 0.90]
},
    tier: { round:[88,40,.87], square:[100,55,.84], rectangleHorizontal:[88,-220,.87] },
    tallTier: { round:[75,0,.88], square:[78,4,.87], rectangleHorizontal:[75,-260,.88] },
    halfSheet: { rectangleHorizontal:[159.0955,248.2004,.762644] },
    fullSheet: { rectangleHorizontal:[179.5674,316.6618,.712675] },
    number0: {
        square: [163.2443, 21.1758, 0.742009],
        letterNumber: [163.2443, 21.1758, 0.742009]
    },

    number1: {
        square: [155.4427, 9.6082, 0.744368],
        letterNumber: [155.4427, 9.6082, 0.744368]
    },

    number2: {
        square: [160.6533, 9.6082, 0.744368],
        letterNumber: [160.6533, 9.6082, 0.744368]
    },

    number3: {
        square: [164.3592, 14, 0.737864],
        letterNumber: [164.3592, 14, 0.737864]
    },

    number4: {
        square: [186.8887, 47.667, 0.68929],
        letterNumber: [186.8887, 47.667, 0.68929]
    },

    number5: {
        square: [164.808, 13.3366, 0.737148],
        letterNumber: [164.808, 13.3366, 0.737148]
    },

    number6: {
        square: [165.5975, 13.3429, 0.730067],
        letterNumber: [165.5975, 13.3429, 0.730067]
    },

    number7: {
        square: [162.8835, 15.4757, 0.737864],
        letterNumber: [162.8835, 15.4757, 0.737864]
    },

    number8: {
        square: [163.1278, 15.6922, 0.735721],
        letterNumber: [163.1278, 15.6922, 0.735721]
    },

    number9: {
        square: [168.8929, 20.9751, 0.726577],
        letterNumber: [168.8929, 20.9751, 0.726577]
    },

    letter: {
        square: [206.6667, 133.3333, 0.666667],
        letterNumber: [206.6667, 133.3333, 0.666667]
    },
    heart5in: { round:[80.6229,131.3771,.868644], square:[93.9492,148.0508,.847458], rectangleHorizontal:[80.6229,-128.6229,.868644] },
    tallHeart5in: { round:[92.6802,113.9979,.851506], square:[105.7124,131.0955,.830737], rectangleHorizontal:[92.6802,-146.0021,.851506] }
};

function normalizeHexColor(hexColor) {
    if (
        typeof hexColor !== "string" ||
        !/^#[0-9a-fA-F]{6}$/.test(hexColor)
    ) {
        return "#F7B6D2";
    }

    return hexColor.toUpperCase();
}

function hexToRgb(hexColor) {
    const normalized = normalizeHexColor(
        hexColor
    );

    return {
        red: Number.parseInt(
            normalized.slice(1, 3),
            16
        ),

        green: Number.parseInt(
            normalized.slice(3, 5),
            16
        ),

        blue: Number.parseInt(
            normalized.slice(5, 7),
            16
        )
    };
}

function rgbToHex(red, green, blue) {
    const channels = [red, green, blue].map(
        (channel) => {
            const safeChannel = clampNumber(
                Math.round(channel),
                0,
                255
            );

            return safeChannel
                .toString(16)
                .padStart(2, "0");
        }
    );

    return `#${channels.join("")}`.toUpperCase();
}

function mixHexColor(
    sourceColor,
    targetColor,
    amount
) {
    const source = hexToRgb(sourceColor);
    const target = hexToRgb(targetColor);

    const safeAmount = clampNumber(
        amount,
        0,
        1
    );

    return rgbToHex(
        source.red +
            (target.red - source.red) *
                safeAmount,

        source.green +
            (target.green - source.green) *
                safeAmount,

        source.blue +
            (target.blue - source.blue) *
                safeAmount
    );
}

function getEffectiveCakeBorderColor() {
    return builderState
        .cakeBorderColor;
}

function getEffectiveCakeBorderBottomColor() {
    const useOneBorderColor =
        getSelectedCakeProduct()
            .shape ===
        "numberLetter";

    if (useOneBorderColor) {
        return builderState
            .cakeBorderColor;
    }

    return builderState
        .cakeBorderBottomColor;
}

function getLightenedCakePreviewColor(color) {
    if (!color || color === "original") {
        return color;
    }

    return normalizeHexColor(color);
}

function getSelectedCakeProduct() {
    return (
        cakeProducts[builderState.cakeProductId] ||
        cakeProducts["round-6"]
    );
}

function cakeSupportsCoverage(
    product = getSelectedCakeProduct()
) {
    return [
        "round",
        "heart",
        "star",
        "square",
        "tier"
    ].includes(product.shape);
}

const realisticImageCache = new Map();

const maximumRealisticImageCacheSize = 56;

const maximumTintedColorsPerAsset = 8;

function trimMapCache(
    cache,
    maximumSize
) {
    while (cache.size > maximumSize) {
        const oldestKey =
            cache.keys().next().value;

        cache.delete(oldestKey);
    }
}

function setLimitedCacheValue(
    cache,
    key,
    value,
    maximumSize =
        maximumTintedColorsPerAsset
) {
    if (cache.has(key)) {
        cache.delete(key);
    }

    cache.set(key, value);

    trimMapCache(
        cache,
        maximumSize
    );
}

const tintedLayerCache =
    new WeakMap();

const twoToneSprinkleLayerCache =
    new WeakMap();

let realisticRenderVersion = 0;

const unifiedRecolorSettings = Object.freeze({
    lowPercentile: 0.08,
    midPercentile: 0.50,
    highPercentile: 0.92,

    minimumTonalRange: 40,

    /*
        Normal detail response used by
        piping, borders, flowers, macarons,
        cupcakes, etc.
    */
    detailPower: 1.40,

    /*
        Smooth cake bodies suppress small
        photographic buttercream texture
        while preserving major lighting.
    */
    smoothSurfaceDetailPower: 2.00,

    shadowForDarkColor: 0.22,
    shadowForLightColor: 0.28,

    /*
        Only protect LIGHT colors from
        overly dark source shadows.

        Chocolate / Hot Pink stay below
        this range and therefore remain
        essentially unchanged.
    */
    lightShadowProtectionStart: 0.58,
    lightShadowProtectionEnd: 0.90,
    lightShadowMinimum: 0.48,

    highlightForDarkColor: 0.52,
    highlightForLightColor: 0.18
});

function loadRealisticImage(url) {
    if (realisticImageCache.has(url)) {
        const cachedRequest =
            realisticImageCache.get(url);

        realisticImageCache.delete(url);

        realisticImageCache.set(
            url,
            cachedRequest
        );

        return cachedRequest;
    }

    const request = new Promise(
        (resolve, reject) => {
            const image = new Image();

            image.onload = () =>
                resolve(image);

            image.onerror = () => {
                realisticImageCache.delete(
                    url
                );

                reject(
                    new Error(
                        `Unable to load ${url}`
                    )
                );
            };

            image.src = url;
        }
    );

    realisticImageCache.set(
        url,
        request
    );

    trimMapCache(
        realisticImageCache,
        maximumRealisticImageCacheSize
    );

    return request;
}

function getUnifiedRecolorPercentile(
    histogram,
    totalWeight,
    percentile
) {
    if (!totalWeight) {
        return 128;
    }

    const target =
        totalWeight * percentile;

    let runningWeight = 0;

    for (
        let value = 0;
        value < 256;
        value += 1
    ) {
        runningWeight +=
            histogram[value];

        if (
            runningWeight >= target
        ) {
            return value;
        }
    }

    return 255;
}

function makeTintedLayer(
    image,
    mask,
    color,
    detailPower =
        unifiedRecolorSettings.detailPower
) {
    if (
        !color ||
        color === "original" ||
        !mask
    ) {
        return image;
    }

    let maskCache =
        tintedLayerCache.get(image);

    if (!maskCache) {
        maskCache =
            new WeakMap();

        tintedLayerCache.set(
            image,
            maskCache
        );
    }

    let colorCache =
        maskCache.get(mask);

    if (!colorCache) {
        colorCache =
            new Map();

        maskCache.set(
            mask,
            colorCache
        );
    }

const normalizedColor =
    normalizeHexColor(color);

const numericDetailPower =
    Number(detailPower);

const safeDetailPower =
    Number.isFinite(
        numericDetailPower
    )
        ? clampNumber(
            numericDetailPower,
            0.75,
            3
        )
        : unifiedRecolorSettings
            .detailPower;

const cacheKey =
    `${normalizedColor}|${safeDetailPower.toFixed(3)}`;

if (
    colorCache.has(
        cacheKey
    )
) {
    return colorCache.get(
        cacheKey
    );
}


    /*
        -------------------------------------
        SOURCE + MASK
        -------------------------------------
    */

    const width =
        image.naturalWidth ||
        image.width;

    const height =
        image.naturalHeight ||
        image.height;


    const sourceCanvas =
        document.createElement(
            "canvas"
        );

    sourceCanvas.width = width;
    sourceCanvas.height = height;

    const sourceContext =
        sourceCanvas.getContext(
            "2d",
            {
                willReadFrequently: true
            }
        );

    sourceContext.drawImage(
        image,
        0,
        0,
        width,
        height
    );


    const maskCanvas =
        document.createElement(
            "canvas"
        );

    maskCanvas.width = width;
    maskCanvas.height = height;

    const maskContext =
        maskCanvas.getContext(
            "2d",
            {
                willReadFrequently: true
            }
        );

    maskContext.drawImage(
        mask,
        0,
        0,
        width,
        height
    );


    const sourceData =
        sourceContext.getImageData(
            0,
            0,
            width,
            height
        );

    const maskData =
        maskContext.getImageData(
            0,
            0,
            width,
            height
        );

    const sourcePixels =
        sourceData.data;

    const maskPixels =
        maskData.data;


    /*
        -------------------------------------
        ANALYZE THE ASSET'S LIGHTING

        We are NOT keeping its original hue.

        We only measure:
        shadows
        midtones
        highlights
        -------------------------------------
    */

    const histogram =
        new Uint32Array(256);

    let totalWeight = 0;

    for (
        let index = 0;
        index < sourcePixels.length;
        index += 4
    ) {
        const maskAlpha =
            maskPixels[index + 3];

        const sourceAlpha =
            sourcePixels[index + 3];

        if (
            maskAlpha <= 8 ||
            sourceAlpha <= 8
        ) {
            continue;
        }

        const luminance =
            Math.round(
                sourcePixels[index] *
                    0.2126 +
                sourcePixels[index + 1] *
                    0.7152 +
                sourcePixels[index + 2] *
                    0.0722
            );

        histogram[luminance] +=
            maskAlpha;

        totalWeight +=
            maskAlpha;
    }


    /*
        Instead of trusting every PNG's
        original brightness range, find
        its useful dark / middle / light
        points.

        This is what makes different assets
        speak the same tonal language.
    */

    const low =
        getUnifiedRecolorPercentile(
            histogram,
            totalWeight,
            unifiedRecolorSettings
                .lowPercentile
        );

    const middle =
        getUnifiedRecolorPercentile(
            histogram,
            totalWeight,
            unifiedRecolorSettings
                .midPercentile
        );

    const high =
        getUnifiedRecolorPercentile(
            histogram,
            totalWeight,
            unifiedRecolorSettings
                .highPercentile
        );


    const shadowRange =
        Math.max(
            middle - low,
            unifiedRecolorSettings
                .minimumTonalRange
        );

    const highlightRange =
        Math.max(
            high - middle,
            unifiedRecolorSettings
                .minimumTonalRange
        );


    /*
        -------------------------------------
        CUSTOMER'S COLOR

        THIS is now the actual hue.

        Original PNG color contributes ZERO.
        -------------------------------------
    */

    const target =
        hexToRgb(
            normalizedColor
        );

    const selectedLuminance =
        (
            target.red * 0.2126 +
            target.green * 0.7152 +
            target.blue * 0.0722
        ) / 255;


    /*
        Light colors:
        stronger shadows
        gentler highlights

        Dark colors:
        gentler shadows
        stronger highlights
    */

const baseShadowStrength =
    unifiedRecolorSettings
        .shadowForDarkColor +
    (
        unifiedRecolorSettings
            .shadowForLightColor -
        unifiedRecolorSettings
            .shadowForDarkColor
    ) *
    selectedLuminance;


const lightShadowProgress =
    clampNumber(
        (
            selectedLuminance -
            unifiedRecolorSettings
                .lightShadowProtectionStart
        ) /
        (
            unifiedRecolorSettings
                .lightShadowProtectionEnd -
            unifiedRecolorSettings
                .lightShadowProtectionStart
        ),
        0,
        1
    );


const shadowProtection =
    1 -
    lightShadowProgress *
    (
        1 -
        unifiedRecolorSettings
            .lightShadowMinimum
    );


const shadowStrength =
    baseShadowStrength *
    shadowProtection;


    const highlightStrength =
        unifiedRecolorSettings
            .highlightForDarkColor +
        (
            unifiedRecolorSettings
                .highlightForLightColor -
            unifiedRecolorSettings
                .highlightForDarkColor
        ) *
        selectedLuminance;


    /*
        -------------------------------------
        BUILD THE FINAL COLORED ASSET
        -------------------------------------
    */

    const resultCanvas =
        document.createElement(
            "canvas"
        );

    resultCanvas.width = width;
    resultCanvas.height = height;

    const resultContext =
        resultCanvas.getContext(
            "2d",
            {
                willReadFrequently: true
            }
        );

    const resultData =
        resultContext.createImageData(
            width,
            height
        );

    const resultPixels =
        resultData.data;


    for (
        let index = 0;
        index < sourcePixels.length;
        index += 4
    ) {
        const maskAlpha =
            maskPixels[index + 3];

        if (!maskAlpha) {
            continue;
        }

        const sourceAlpha =
            sourcePixels[index + 3];

        let detail = 0;


        /*
            Transparent source pixels should
            not invent shadows/highlights.
            They simply receive the selected
            base color wherever the mask says
            coloring is allowed.
        */

        if (sourceAlpha > 8) {
            const luminance =
                sourcePixels[index] *
                    0.2126 +
                sourcePixels[index + 1] *
                    0.7152 +
                sourcePixels[index + 2] *
                    0.0722;


            if (luminance < middle) {
                detail =
                    -(
                        (
                            middle -
                            luminance
                        ) /
                        shadowRange
                    );
            } else {
                detail =
                    (
                        luminance -
                        middle
                    ) /
                    highlightRange;
            }


            detail =
                clampNumber(
                    detail,
                    -1,
                    1
                );


            /*
                Preserve large folds/ridges,
                soften tiny noisy texture.
            */

detail =
    Math.sign(detail) *
    Math.pow(
        Math.abs(detail),
        safeDetailPower
    );
        }


        let red =
            target.red;

        let green =
            target.green;

        let blue =
            target.blue;


        /*
            DARK SOURCE DETAIL

            Darken the SELECTED COLOR.
            Do not restore original PNG hue.
        */

        if (detail < 0) {
            const amount =
                Math.abs(detail) *
                shadowStrength;

            red *=
                1 - amount;

            green *=
                1 - amount;

            blue *=
                1 - amount;
        }


        /*
            LIGHT SOURCE DETAIL

            Lift the SELECTED COLOR toward
            white according to the physical
            highlights in the artwork.
        */

        if (detail > 0) {
            const amount =
                detail *
                highlightStrength;

            red +=
                (255 - red) *
                amount;

            green +=
                (255 - green) *
                amount;

            blue +=
                (255 - blue) *
                amount;
        }


        resultPixels[index] =
            Math.round(
                clampNumber(
                    red,
                    0,
                    255
                )
            );

        resultPixels[index + 1] =
            Math.round(
                clampNumber(
                    green,
                    0,
                    255
                )
            );

        resultPixels[index + 2] =
            Math.round(
                clampNumber(
                    blue,
                    0,
                    255
                )
            );

        /*
            The mask owns transparency.

            The source PNG owns lighting,
            NOT final color opacity.
        */

        resultPixels[index + 3] =
            maskAlpha;
    }


    resultContext.putImageData(
        resultData,
        0,
        0
    );


setLimitedCacheValue(
    colorCache,
    cacheKey,
    resultCanvas
);


    return resultCanvas;
}

function getContainedAssetSize(image, scale) {
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const containScale = Math.min(
        realisticCakeCanvas.width / sourceWidth,
        realisticCakeCanvas.height / sourceHeight
    );

    return {
        width: sourceWidth * containScale * scale,
        height: sourceHeight * containScale * scale
    };
}

function getCakeSurfaceDetailPower() {
    const usesSmoothCakeSurface =
        builderState.cakeCoverage ===
            "full" &&
        builderState.cakeFinish !==
            "Simple Texture";

    return usesSmoothCakeSurface
        ? unifiedRecolorSettings
            .smoothSurfaceDetailPower
        : unifiedRecolorSettings
            .detailPower;
}

function drawRecoloredAsset(
    context,
    image,
    mask,
    color,
    x,
    y,
    width,
    height,
    detailPower =
        unifiedRecolorSettings.detailPower
) {
    if (!color || color === "original") {
        context.drawImage(
            image,
            x,
            y,
            width,
            height
        );

        return;
    }

const tintLayer = makeTintedLayer(
    image,
    mask,
    color,
    detailPower
);

    context.save();
    context.globalAlpha = 1;

    context.drawImage(
        tintLayer,
        x,
        y,
        width,
        height
    );

    context.restore();
}

function getNumberLetterStyleSlug() {
    if (
        builderState.numberLetterStyle ===
        "Layered Piped"
    ) {
        return "Layered-Piped";
    }

    /*
        Fully Frosted uses the clean blank cake.
        Its decoration comes from normal border assets.
    */
    return "";
}

function getNumberLetterPreviewEntries(product) {
    const isDouble =
        product.characterCount === 2;

const doublePlacements = [
    [83, 373, 0.391],
    [653, 373, 0.391]
];

    const styleSlug =
        getNumberLetterStyleSlug();

    function createEntry(
        characterType,
        characterValue,
        originalFile,
        key,
        placement = null
    ) {
        const file = styleSlug
            ? `TPJ-Number-Letter-${styleSlug}-${characterType}-${characterValue}-Base.png`
            : originalFile;

        return {
            file,
            key,
            characterType,
            characterValue,
            placement
        };
    }

    if (
        builderState.numberLetterKind ===
        "letter"
    ) {
        const entry = createEntry(
            "Letter",
            "A",
            "TPJ-Asset-024-Blank-Letter-A-Cake.png",
            "letter"
        );

        return isDouble
            ? doublePlacements.map(
                (placement) => ({
                    ...entry,
                    placement
                })
            )
            : [entry];
    }

    const digits = isDouble
        ? [
            builderState.numberCakeFirst,
            builderState.numberCakeSecond
        ]
        : [builderState.numberCakeFirst];

    return digits.map(
        (digit, index) => {
            const [originalFile, key] =
                numberCakeAssetMap[digit] ||
                numberCakeAssetMap["0"];

            return createEntry(
                "Number",
                digit,
                originalFile,
                key,
                isDouble
                    ? doublePlacements[index]
                    : null
            );
        }
    );
}

async function loadNumberLetterStyleAssets(
    entry
) {
    const styleSlug =
        getNumberLetterStyleSlug();

    if (
        !styleSlug ||
        !entry.characterType ||
        !entry.characterValue
    ) {
        return null;
    }

    const prefix =
        `TPJ-Number-Letter-${styleSlug}-${entry.characterType}-${entry.characterValue}`;

    const files = [
        `${prefix}-Accent-1-Strokes.png`,
        `${prefix}-Accent-1-Mask.png`,
        `${prefix}-Accent-2-Strokes.png`,
        `${prefix}-Accent-2-Mask.png`
    ];

    const images = await Promise.all(
        files.map(
            (file) =>
                loadOptionalRealisticImage(
                    `${finalAssetRoot}/cakes/${file}?v=tpj-number-letter-styles-1`
                )
        )
    );

    if (images.some((image) => !image)) {
        return null;
    }

    return {
        type: "numberLetterPiping",
        images
    };
}

function getCoveragePreviewEntry(product) {
    const coverage =
        builderState.cakeCoverage;

    if (
        coverage === "full" ||
        !cakeSupportsCoverage(product)
    ) {
        return null;
    }

    const coverageName =
        coverage === "naked"
            ? "Naked"
            : "Semi-Naked";

    if (
        builderState.cakeProductId ===
        "heart-5-bento"
    ) {
        return {
            file:
                `TPJ-Coverage-${coverageName}-Bento-5in-Heart-4-Cupcakes.png`,
            key: "heart5in"
        };
    }

    if (
        builderState.cakeProductId ===
        "heart-5-tall"
    ) {
        return {
            file:
                `TPJ-Coverage-${coverageName}-Tall-5in-Heart.png`,
            key: "tallHeart5in"
        };
    }

    if (product.shape === "tier") {
        const isTallTier =
            builderState.cakeProductId ===
            "tier-4-6-tall";

        return {
            file: isTallTier
                ? `TPJ-Coverage-${coverageName}-Tall-Two-Tier-4in-6in.png`
                : `TPJ-Coverage-${coverageName}-Two-Tier-4in-6in.png`,

            key: isTallTier
                ? "tallTier"
                : "tier"
        };
    }

    if (product.shape === "round") {
        return {
            file:
                coverage === "naked"
                    ? builderState.isTall
                        ? "TPJ-Asset-047-Naked-Tall-Round-Cake.png"
                        : "TPJ-Asset-031-Naked-Round-Cake.png"
                    : builderState.isTall
                        ? "TPJ-Asset-048-Semi-Naked-Tall-Round-Cake.png"
                        : "TPJ-Asset-032-Semi-Naked-Round-Cake.png",

            key: builderState.isTall
                ? "tallRound"
                : "round"
        };
    }

    const shapeName = {
        heart: "Heart",
        star: "Star",
        square: "Square"
    }[product.shape];

    if (!shapeName) {
        return null;
    }

    return {
        file:
            `TPJ-Coverage-${coverageName}-${builderState.isTall ? "Tall-" : ""}${shapeName}.png`,

        key: builderState.isTall
            ? `tall${shapeName}`
            : product.shape
    };
}

function getCakePreviewEntries(product) {
    const coverageEntry =
    getCoveragePreviewEntry(product);

if (coverageEntry) {
    return [coverageEntry];
}
/*
    REAL SIMPLE TEXTURE ASSETS
    for sheets and two-tier cakes.
*/

if (
    builderState.cakeFinish ===
        "Simple Texture" &&
    builderState.cakeCoverage === "full"
) {
    if (
        builderState.cakeProductId ===
        "sheet-half"
    ) {
        return [{
            file:
                "TPJ-Finish-Simple-Texture-Horizontal-Comb-Half-Sheet.png",
            key: "halfSheet"
        }];
    }

    if (
        builderState.cakeProductId ===
        "sheet-full"
    ) {
        return [{
            file:
                "TPJ-Finish-Simple-Texture-Horizontal-Comb-Full-Sheet.png",
            key: "fullSheet"
        }];
    }

    if (
        builderState.cakeProductId ===
        "tier-4-6-standard"
    ) {
        return [{
            file:
                "TPJ-Finish-Simple-Texture-Horizontal-Comb-Two-Tier.png",
            key: "tier"
        }];
    }

    if (
        builderState.cakeProductId ===
        "tier-4-6-tall"
    ) {
        return [{
            file:
                "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-Two-Tier.png",
            key: "tallTier"
        }];
    }
}
if (
    builderState.cakeProductId ===
    "heart-5-bento"
) {
    return [{
        file:
            "TPJ-Asset-008-Bento-Box-5in-Heart-4-Cupcakes.png",
        key: "heart5in"
    }];
}
    if (product.previewFile) {
        return [{
            file: product.previewFile,
            key: product.previewKey
        }];
    }

    if (product.shape === "sheet") {
        const sheetAsset =
            sheetAssetMap[builderState.cakeProductId] ||
            sheetAssetMap["sheet-half"];

        return [sheetAsset];
    }

    if (product.shape === "numberLetter") {
        return getNumberLetterPreviewEntries(product);
    }

    const shapeAssets =
        cakeAssetMap[product.shape] ||
        cakeAssetMap.round;

 let file = builderState.isTall
    ? shapeAssets.tall
    : shapeAssets.standard;

let key = builderState.isTall
    ? shapeAssets.tallKey
    : shapeAssets.key;


/*
    SIMPLE TEXTURE ASSET SWAP
*/

const simpleTextureAssetMap = {
    round: {
        standard:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Round.png",

        tall:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-Round.png"
    },

    heart: {
        standard:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Heart.png",

        tall:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-Heart.png"
    },

    star: {
        standard:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Star.png",

        tall:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-Star.png"
    },

    square: {
        standard:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Square.png",

        tall:
            "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-Square.png"
    }
};

if (builderState.cakeFinish === "Simple Texture") {
    const textureAssets =
        simpleTextureAssetMap[product.shape];

    if (textureAssets) {
        file = builderState.isTall
            ? textureAssets.tall
            : textureAssets.standard;
    }
}
if (builderState.cakeProductId === "heart-5-tall") {
    file =
        builderState.cakeFinish === "Simple Texture"
            ? "TPJ-Finish-Simple-Texture-Horizontal-Comb-Tall-5in-Heart.png"
            : "TPJ-Asset-026-Blank-Tall-5in-Heart-Standalone-Cake.png";

    key = "tallHeart5in";
}


    return [{ file, key }];
}

function drawContainedCanvasImage(
    context,
    image,
    canvas,
    scaleMultiplier = 1,
    offsetY = 0
) {
    const scale = Math.min(
        canvas.width / image.naturalWidth,
        canvas.height / image.naturalHeight
    ) * scaleMultiplier;
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const x = (canvas.width - width) / 2;
    const y = (canvas.height - height) / 2 + offsetY;

    context.drawImage(image, x, y, width, height);

    return { x, y, width, height, scale };
}

const coverageButtercreamMaskCache =
    new WeakMap();

function getCoverageButtercreamMask(image) {
    if (
        coverageButtercreamMaskCache.has(
            image
        )
    ) {
        return coverageButtercreamMaskCache.get(
            image
        );
    }

    const width =
        image.naturalWidth || image.width;

    const height =
        image.naturalHeight || image.height;

    const sourceCanvas =
        document.createElement("canvas");

    sourceCanvas.width = width;
    sourceCanvas.height = height;

    const sourceContext =
        sourceCanvas.getContext("2d", {
            willReadFrequently: true
        });

    sourceContext.drawImage(
        image,
        0,
        0
    );

    const sourcePixels =
        sourceContext.getImageData(
            0,
            0,
            width,
            height
        );

    const maskCanvas =
        document.createElement("canvas");

    maskCanvas.width = width;
    maskCanvas.height = height;

    const maskContext =
        maskCanvas.getContext("2d");

    const maskPixels =
        maskContext.createImageData(
            width,
            height
        );

    for (
        let offset = 0;
        offset < sourcePixels.data.length;
        offset += 4
    ) {
        const red =
            sourcePixels.data[offset];

        const green =
            sourcePixels.data[offset + 1];

        const blue =
            sourcePixels.data[offset + 2];

        const alpha =
            sourcePixels.data[offset + 3];

        const isButtercream =
            alpha > 20 &&
            red > 180 &&
            green > 150 &&
            blue > 125 &&
            red - green < 60 &&
            green - blue < 95;

        if (isButtercream) {
            maskPixels.data[offset] = 255;
            maskPixels.data[offset + 1] = 255;
            maskPixels.data[offset + 2] = 255;
            maskPixels.data[offset + 3] =
                alpha;
        }
    }

    maskContext.putImageData(
        maskPixels,
        0,
        0
    );

    coverageButtercreamMaskCache.set(
        image,
        maskCanvas
    );

    return maskCanvas;
}

function getBentoTransformMap(
    image,
    transform
) {
    const sourceWidth =
        image.naturalWidth || image.width;

    const sourceHeight =
        image.naturalHeight || image.height;

    const scaleX =
        transform.width / sourceWidth;

    const scaleY =
        transform.height / sourceHeight;

    return {
        x: (value) =>
            transform.x + value * scaleX,

        y: (value) =>
            transform.y + value * scaleY,

        radiusX: (value) =>
            value * scaleX,

        radiusY: (value) =>
            value * scaleY,

        scaleX,
        scaleY
    };
}

function traceBentoCakePath(
    context,
    map,
    beginPath = true
) {
    if (beginPath) {
        context.beginPath();
    }

    context.moveTo(
        map.x(451),
        map.y(521)
    );

    context.bezierCurveTo(
        map.x(410), map.y(500),
        map.x(377), map.y(481),
        map.x(334), map.y(483)
    );

    context.bezierCurveTo(
        map.x(268), map.y(486),
        map.x(219), map.y(523),
        map.x(218), map.y(583)
    );

    context.lineTo(
        map.x(218),
        map.y(720)
    );

    context.bezierCurveTo(
        map.x(218), map.y(789),
        map.x(289), map.y(843),
        map.x(392), map.y(870)
    );

    context.bezierCurveTo(
        map.x(500), map.y(844),
        map.x(636), map.y(791),
        map.x(636), map.y(715)
    );

    context.lineTo(
        map.x(636),
        map.y(587)
    );

    context.bezierCurveTo(
        map.x(635), map.y(525),
        map.x(592), map.y(503),
        map.x(547), map.y(505)
    );

    context.bezierCurveTo(
        map.x(507), map.y(505),
        map.x(482), map.y(527),
        map.x(451), map.y(521)
    );

    context.closePath();
}

function drawBentoSimpleTextureAsset(
    context,
    textureImage,
    standaloneImage,
    transform
) {
    if (
        !textureImage ||
        builderState.cakeFinish !==
            "Simple Texture" ||
        builderState.cakeCoverage !== "full"
    ) {
        return;
    }

    const map =
        getBentoTransformMap(
            standaloneImage,
            transform
        );

    const textureColor =
        builderState.mainCakeColor ===
            "original"
            ? "original"
            : getLightenedCakePreviewColor(
                builderState.mainCakeColor
            );

    context.save();

    traceBentoCakePath(
        context,
        map
    );

    context.clip();

    drawRecoloredAsset(
        context,
        textureImage,
        textureImage,
        textureColor,
        transform.x,
        transform.y,
transform.width,
transform.height,
getCakeSurfaceDetailPower()
    );

    context.restore();
}

function drawBentoColorPreview(
    context,
    image,
    cakeMask,
    transform
) {
    const map =
        getBentoTransformMap(
            image,
            transform
        );

  if (
    builderState.mainCakeColor !==
    "original"
) {
    const activeCakeMask =
        cakeMask ||
        (
            builderState.cakeCoverage === "full"
                ? image
                : getCoverageButtercreamMask(
                    image
                )
        );

    context.save();

    traceBentoCakePath(
        context,
        map
    );

    context.clip();

    drawRecoloredAsset(
        context,
        image,
        activeCakeMask,
        getLightenedCakePreviewColor(
            builderState.mainCakeColor
        ),
        transform.x,
        transform.y,
        transform.width,
        transform.height
    );

    context.restore();
}

    if (
        builderState.cupcakeFrostingColor !==
        "original"
    ) {
        context.save();
        context.beginPath();

        [
            [768, 621, 90, 70],
            [987, 656, 86, 71],
            [725, 799, 98, 84],
            [952, 846, 96, 85]
        ].forEach(
            ([x, y, radiusX, radiusY]) => {
                context.moveTo(
                    map.x(x) +
                        map.radiusX(radiusX),
                    map.y(y)
                );

                context.ellipse(
                    map.x(x),
                    map.y(y),
                    map.radiusX(radiusX),
                    map.radiusY(radiusY),
                    0,
                    0,
                    Math.PI * 2
                );
            }
        );

        context.clip();

        drawRecoloredAsset(
            context,
            image,
            image,
            builderState.cupcakeFrostingColor,
            transform.x,
            transform.y,
            transform.width,
            transform.height
        );

        context.restore();
    }
}

function getBentoBorderDrawBox(
    transform,
    placement
) {
    /*
        The normal Bento top-border assets were
        exported in a different vertical registration
        than the correctly fitted Vintage Piping asset.

        These values map the normal top border's
        visible bounds directly onto the Vintage
        Piping top-border bounds.
    */

    if (placement === "top") {
        const scaleX = 449 / 448;
        const scaleY = 322 / 267;

        return {
            x:
                transform.x -
                transform.width * 0.003551136,

            y:
                transform.y -
                transform.height * 0.037142567,

            width:
                transform.width * scaleX,

            height:
                transform.height * scaleY
        };
    }

    /*
        The Bento bottom-border assets are already
        registered correctly. Do not resize or shift them.
    */

    return {
        x: transform.x,
        y: transform.y,
        width: transform.width,
        height: transform.height
    };
}

function drawTwoTierColors(
    context,
    image,
    x,
    y,
    width,
    height,
    recolorMask = image
) {
    const isTall =
        builderState.cakeProductId ===
        "tier-4-6-tall";

    const topTier = isTall
        ? {
            left: 0.287,
            right: 0.714,
            top: 0.051,
            shoulder: 0.103,
            sideBottom: 0.487,
            bottom: 0.552
        }
        : {
            left: 0.263,
            right: 0.737,
            top: 0.128,
            shoulder: 0.205,
            sideBottom: 0.452,
            bottom: 0.544
        };

    /*
        Color the complete cake with the
        selected bottom-tier color first.
    */
    drawRecoloredAsset(
        context,
        image,
        recolorMask,
        getLightenedCakePreviewColor(
            builderState.tierBottomColor
        ),
        x,
        y,
width,
height,
getCakeSurfaceDetailPower()
    );

    const left =
        x + width * topTier.left;

    const right =
        x + width * topTier.right;

    const centerX =
        (left + right) / 2;

    const radiusX =
        (right - left) / 2;

    const top =
        y + height * topTier.top;

    const shoulder =
        y + height * topTier.shoulder;

    const sideBottom =
        y + height * topTier.sideBottom;

    const bottom =
        y + height * topTier.bottom;

    /*
        Clip the top color to the actual
        cylindrical top tier.
    */
    context.save();
    context.beginPath();

    context.moveTo(left, shoulder);

    context.ellipse(
        centerX,
        shoulder,
        radiusX,
        shoulder - top,
        0,
        Math.PI,
        Math.PI * 2
    );

    context.lineTo(right, sideBottom);

    context.ellipse(
        centerX,
        sideBottom,
        radiusX,
        bottom - sideBottom,
        0,
        0,
        Math.PI
    );

    context.closePath();
    context.clip();

    drawRecoloredAsset(
        context,
        image,
        recolorMask,
        getLightenedCakePreviewColor(
            builderState.tierTopColor
        ),
        x,
        y,
width,
height,
getCakeSurfaceDetailPower()
    );

    context.restore();
}

function edibleImageIsReady() {
    return Boolean(
        builderState.edibleImageEnabled &&
        builderState.edibleImageUrl
    );
}

function drawEdibleImageInArea(
    context,
    image,
    area
) {
    /*
        Edible images are intentionally not drawn
        on the live cake preview.

        The uploaded file is shown in the
        edible-image thumbnail for reference.
    */

    return;
}

function getEdibleImageArea(
    product,
    x,
    y,
    width,
    height
) {
    const placement =
        builderState.edibleImagePlacement ||
        "front";

    const isTopPlacement =
        placement === "top";

    /*
        TWO-TIER CAKES
    */

    if (product.shape === "tier") {
        const isTallTier =
            builderState.cakeProductId ===
            "tier-4-6-tall";

        /*
            Top Center means the very top of
            the complete tiered cake.
        */

        if (isTopPlacement) {
            return isTallTier
                ? {
                    centerX:
                        x + width * 0.5,

                    centerY:
                        y + height * 0.105,

                    width:
                        width * 0.22,

                    height:
                        height * 0.13,

                    surface: "top"
                }
                : {
                    centerX:
                        x + width * 0.5,

                    centerY:
                        y + height * 0.17,

                    width:
                        width * 0.25,

                    height:
                        height * 0.14,

                    surface: "top"
                };
        }

        const useTopTier =
            builderState.edibleImageTier ===
            "top";

        /*
            Front face of the smaller top tier.
        */

        if (useTopTier) {
            return isTallTier
                ? {
                    centerX:
                        x + width * 0.5,

                    centerY:
                        y + height * 0.32,

                    width:
                        width * 0.19,

                    height:
                        height * 0.19,

                    surface: "front"
                }
                : {
                    centerX:
                        x + width * 0.5,

                    centerY:
                        y + height * 0.35,

                    width:
                        width * 0.21,

                    height:
                        height * 0.16,

                    surface: "front"
                };
        }

        /*
            Front face of the larger bottom tier.
            This is deliberately lower than the
            previous 0.61 position.
        */

        return isTallTier
            ? {
                centerX:
                    x + width * 0.5,

                centerY:
                    y + height * 0.73,

                width:
                    width * 0.29,

                height:
                    height * 0.19,

                surface: "front"
            }
            : {
                centerX:
                    x + width * 0.5,

                centerY:
                    y + height * 0.71,

                width:
                    width * 0.31,

                height:
                    height * 0.18,

                surface: "front"
            };
    }

    /*
        SHEET CAKES
    */

    if (product.shape === "sheet") {
        return {
            centerX:
                x + width * 0.5,

            centerY:
                y + height * 0.38,

            width:
                width * 0.4,

            height:
                height * 0.23,

            surface: "top"
        };
    }

    /*
        NUMBER AND LETTER CAKES
    */

    if (
        product.shape ===
        "numberLetter"
    ) {
        return {
            centerX:
                x + width * 0.5,

            centerY:
                y + height * 0.43,

            width:
                width * 0.3,

            height:
                height * 0.22,

            surface: "top"
        };
    }

    const isTallCake =
        builderState.isTall ||
        builderState.cakeProductId ===
            "heart-5-tall";

    /*
        TOP CENTER OF A SINGLE CAKE
    */

    if (isTopPlacement) {
        const topCenterMap = {
            round: isTallCake
                ? 0.2
                : 0.26,

            heart: isTallCake
                ? 0.22
                : 0.29,

            star: isTallCake
                ? 0.23
                : 0.31,

            square: isTallCake
                ? 0.19
                : 0.26
        };

        return {
            centerX:
                x + width * 0.5,

            centerY:
                y +
                height *
                    (
                        topCenterMap[
                            product.shape
                        ] || 0.26
                    ),

            width:
                width *
                    (
                        isTallCake
                            ? 0.25
                            : 0.31
                    ),

            height:
                height *
                    (
                        isTallCake
                            ? 0.13
                            : 0.16
                    ),

            surface: "top"
        };
    }

    /*
        FRONT FACE OF A SINGLE CAKE
    */

    return {
        centerX:
            x + width * 0.5,

        centerY:
            y +
            height *
                (
                    isTallCake
                        ? 0.5
                        : 0.53
                ),

        width:
            width *
                (
                    isTallCake
                        ? 0.28
                        : 0.32
                ),

        height:
            height *
                (
                    isTallCake
                        ? 0.24
                        : 0.21
                ),

        surface: "front"
    };
}

function drawBentoEdibleImage(
    context,
    image,
    transform,
    sourceImage
) {
    if (
        !image ||
        !edibleImageIsReady()
    ) {
        return;
    }

    context.save();

    context.translate(
        transform.x,
        transform.y
    );

    context.scale(
        transform.width /
            sourceImage.naturalWidth,

        transform.height /
            sourceImage.naturalHeight
    );

    const isTopPlacement =
        builderState.edibleImagePlacement ===
        "top";

    drawEdibleImageInArea(
        context,
        image,
        isTopPlacement
            ? {
                centerX: 430,
                centerY: 515,
                width: 250,
                height: 125,
                surface: "top"
            }
            : {
                centerX: 430,
                centerY: 630,
                width: 255,
                height: 145,
                surface: "front"
            }
    );

    context.restore();
}

const realisticFinishShapeMap = {
    round: "Round",
    heart: "Heart",
    star: "Star",
    square: "Square",

    tallRound: "Tall-Round",
    tallHeart: "Tall-Heart",
    tallStar: "Tall-Star",
    tallSquare: "Tall-Square",

    tier: "Two-Tier",
    tallTier: "Tall-Two-Tier",

    halfSheet: "Half-Sheet",
    fullSheet: "Full-Sheet",

    heart5in: "5in-Heart",
tallHeart5in: "Tall-5in-Heart",

number0: "Number-0",
number1: "Number-1",
number2: "Number-2",
number3: "Number-3",
number4: "Number-4",
number5: "Number-5",
number6: "Number-6",
number7: "Number-7",
number8: "Number-8",
number9: "Number-9",
letter: "Letter-A"
};

const borderStyleNameMap = {
    shell: "Shell",
    rope: "Rope",
    rosette: "Rosette",
    ruffle: "Ruffle"
};

function getBorderShapeName(
    entryKey,
    isBento = false
) {
    if (isBento) {
        return "Bento-5in-Heart";
    }

    return realisticFinishShapeMap[
        entryKey
    ] || null;
}

function getSprinkleAssetFiles(
    entryKey,
    placement,
    isBento = false
) {
    const shapeName =
        getBorderShapeName(
            entryKey,
            isBento
        );

    if (!shapeName) {
        return null;
    }

    const placementName =
        placement === "top"
            ? "Top"
            : placement === "middle"
                ? "Middle"
                : "Bottom";

    return {
        strokes:
            `TPJ-Border-${shapeName}-${placementName}-Sprinkles.png`,

        mask:
            `TPJ-Border-${shapeName}-${placementName}-Mask.png`
    };
}

async function loadSprinkleAssets(
    entryKey,
    placement,
    isBento = false
) {
    const files =
        getSprinkleAssetFiles(
            entryKey,
            placement,
            isBento
        );

    if (!files) {
        return null;
    }
const sprinkleRoot =
    `${finalAssetRoot}/borders/Sprinkles`;

    const [
        strokes,
        mask
    ] = await Promise.all([
        loadOptionalRealisticImage(
      `${sprinkleRoot}/${files.strokes}${sprinkleAssetVersion}`
        ),

        loadOptionalRealisticImage(
      `${sprinkleRoot}/${files.mask}${sprinkleAssetVersion}`
        )
    ]);

    if (!strokes || !mask) {
        return null;
    }

    return {
        strokes,
        mask
    };
}

async function loadSelectedSprinkleAssets(
    entryKey,
    isBento = false
) {
    if (!builderState.cakeBorderSprinkles) {
        return {
            top: null,
            middle: null,
            bottom: null
        };
    }

    const placement =
        builderState
            .cakeBorderSprinklePlacement;

    const needsTop =
        placement === "top" ||
        placement === "both";

    const needsBottom =
        placement === "bottom" ||
        placement === "both";

    /*
        On a two-tier cake, the middle seam
        acts as another top-border location.
    */
    const needsMiddle =
        (
            entryKey === "tier" ||
            entryKey === "tallTier"
        ) &&
        needsTop;

    const [
        top,
        middle,
        bottom
    ] = await Promise.all([
        needsTop
            ? loadSprinkleAssets(
                entryKey,
                "top",
                isBento
            )
            : Promise.resolve(null),

        needsMiddle
            ? loadSprinkleAssets(
                entryKey,
                "middle",
                isBento
            )
            : Promise.resolve(null),

        needsBottom
            ? loadSprinkleAssets(
                entryKey,
                "bottom",
                isBento
            )
            : Promise.resolve(null)
    ]);

    return {
        top,
        middle,
        bottom
    };
}

function makeTwoToneSprinkleLayer(
    image,
    mask,
    color
) {
    let maskCache =
        twoToneSprinkleLayerCache.get(
            image
        );

    if (!maskCache) {
        maskCache = new WeakMap();

        twoToneSprinkleLayerCache.set(
            image,
            maskCache
        );
    }

    let colorCache =
        maskCache.get(mask);

    if (!colorCache) {
        colorCache = new Map();

        maskCache.set(
            mask,
            colorCache
        );
    }

    const normalizedColor =
        normalizeHexColor(color);

    if (
        colorCache.has(
            normalizedColor
        )
    ) {
        return colorCache.get(
            normalizedColor
        );
    }

    const width =
        image.naturalWidth ||
        image.width;

    const height =
        image.naturalHeight ||
        image.height;


    /*
        Two shades from ONE selected
        color family.
    */

    const lightColor =
        hexToRgb(
            mixHexColor(
                normalizedColor,
                "#FFFFFF",
                0.30
            )
        );

    const darkColor =
        hexToRgb(
            mixHexColor(
                normalizedColor,
                "#000000",
                0.16
            )
        );


    const sourceCanvas =
        document.createElement(
            "canvas"
        );

    sourceCanvas.width = width;
    sourceCanvas.height = height;

    const sourceContext =
        sourceCanvas.getContext(
            "2d",
            {
                willReadFrequently: true
            }
        );

    sourceContext.drawImage(
        image,
        0,
        0,
        width,
        height
    );

    const sourceData =
        sourceContext.getImageData(
            0,
            0,
            width,
            height
        );


    const maskCanvas =
        document.createElement(
            "canvas"
        );

    maskCanvas.width = width;
    maskCanvas.height = height;

    const maskContext =
        maskCanvas.getContext(
            "2d",
            {
                willReadFrequently: true
            }
        );

    maskContext.drawImage(
        mask,
        0,
        0,
        width,
        height
    );

    const maskData =
        maskContext.getImageData(
            0,
            0,
            width,
            height
        );


    const resultCanvas =
        document.createElement(
            "canvas"
        );

    resultCanvas.width = width;
    resultCanvas.height = height;

    const resultContext =
        resultCanvas.getContext(
            "2d"
        );

    const resultData =
        resultContext.createImageData(
            width,
            height
        );


    /*
        Find each individual sprinkle
        silhouette in the mask.

        Each whole sprinkle gets either
        the light or dark version.

        This prevents one sprinkle from
        becoming half one color and half
        another.
    */

    const visited =
        new Uint8Array(
            width * height
        );

    const alphaThreshold = 10;

    let componentNumber = 0;


    function pixelIsSprinkle(
        pixelIndex
    ) {
        const dataIndex =
            pixelIndex * 4;

        return (
            maskData.data[
                dataIndex + 3
            ] > alphaThreshold &&
            sourceData.data[
                dataIndex + 3
            ] > alphaThreshold
        );
    }


    for (
        let pixelIndex = 0;
        pixelIndex < width * height;
        pixelIndex += 1
    ) {
        if (
            visited[pixelIndex] ||
            !pixelIsSprinkle(
                pixelIndex
            )
        ) {
            continue;
        }

        const tone =
            componentNumber % 2 === 0
                ? lightColor
                : darkColor;

        componentNumber += 1;

        const stack = [
            pixelIndex
        ];

        visited[pixelIndex] = 1;


        while (stack.length) {
            const current =
                stack.pop();

            const x =
                current % width;

            const y =
                Math.floor(
                    current / width
                );

            const dataIndex =
                current * 4;

            const maskAlpha =
                maskData.data[
                    dataIndex + 3
                ];

            const sourceAlpha =
                sourceData.data[
                    dataIndex + 3
                ];

            const finalAlpha =
                Math.round(
                    (
                        maskAlpha *
                        sourceAlpha
                    ) /
                    255
                );


            resultData.data[
                dataIndex
            ] = tone.red;

            resultData.data[
                dataIndex + 1
            ] = tone.green;

            resultData.data[
                dataIndex + 2
            ] = tone.blue;

            resultData.data[
                dataIndex + 3
            ] = finalAlpha;


            const left =
                current - 1;

            const right =
                current + 1;

            const up =
                current - width;

            const down =
                current + width;


            if (
                x > 0 &&
                !visited[left] &&
                pixelIsSprinkle(left)
            ) {
                visited[left] = 1;
                stack.push(left);
            }


            if (
                x < width - 1 &&
                !visited[right] &&
                pixelIsSprinkle(right)
            ) {
                visited[right] = 1;
                stack.push(right);
            }


            if (
                y > 0 &&
                !visited[up] &&
                pixelIsSprinkle(up)
            ) {
                visited[up] = 1;
                stack.push(up);
            }


            if (
                y < height - 1 &&
                !visited[down] &&
                pixelIsSprinkle(down)
            ) {
                visited[down] = 1;
                stack.push(down);
            }
        }
    }


    resultContext.putImageData(
        resultData,
        0,
        0
    );


    setLimitedCacheValue(
        colorCache,
        normalizedColor,
        resultCanvas
    );

    return resultCanvas;
}

function drawCakeSprinkles(
    context,
    assets,
    x,
    y,
    width,
    height
) {
    if (!assets) {
        return;
    }

    const sprinkleColor =
        builderState
            .cakeBorderSprinkleColor ||
        "#F7B6D2";

    const tintedSprinkles =
        makeTwoToneSprinkleLayer(
            assets.strokes,
            assets.mask,
            sprinkleColor
        );

    context.save();

    context.globalCompositeOperation =
        "source-over";

    context.globalAlpha = 1;

    context.drawImage(
        tintedSprinkles,
        x,
        y,
        width,
        height
    );

    context.restore();
}

function usesCombinedNumberLetterBorder(
    entryKey
) {
    const shapeName =
        realisticFinishShapeMap[
            entryKey
        ] || "";

    return (
        shapeName.startsWith("Number-") ||
        shapeName === "Letter-A"
    );
}

function getBorderAssetFiles(
    entryKey,
    placement,
    isBento = false
) {
    const styleName =
        borderStyleNameMap[
            builderState.cakeBorderStyle
        ];

    const shapeName =
        getBorderShapeName(
            entryKey,
            isBento
        );

    if (
        !styleName ||
        !shapeName
    ) {
        return null;
    }

if (
    usesCombinedNumberLetterBorder(
        entryKey
    )
) {
    const prefix =
        `TPJ-Border-${styleName}-${shapeName}-Border`;

    return {
        mask:
            `${prefix}-Mask.png`,

        strokes:
            `${prefix}-Strokes.png`
    };
}


    /*
        REGULAR CAKES + TIERS
    */

    const placementName =
        placement === "top"
            ? "Top"
            : placement === "middle"
                ? "Middle"
                : "Bottom";

    const prefix =
        `TPJ-Border-${styleName}-${shapeName}-${placementName}`;

    return {
        mask:
            `${prefix}-Mask.png`,

        strokes:
            `${prefix}-Strokes.png`
    };
}

async function loadBorderAssets(
    entryKey,
    placement,
    isBento = false
) {
    const files =
        getBorderAssetFiles(
            entryKey,
            placement,
            isBento
        );

    if (!files) {
        return null;
    }

const styleFolder =
    borderStyleNameMap[
        builderState.cakeBorderStyle
    ];

const borderRoot =
    `${finalAssetRoot}/borders/${styleFolder}`;

const [
    strokes,
    mask
] = await Promise.all([
    loadOptionalRealisticImage(
        `${borderRoot}/${files.strokes}${cakeAssetVersion}`
    ),

    loadOptionalRealisticImage(
        `${borderRoot}/${files.mask}${cakeAssetVersion}`
    )
]);

if (!strokes || !mask) {
    return null;
}

return {
    strokes,
    mask
};
}

function getBorderDrawBox(
    assets,
    x,
    y,
    width,
    height
) {
    return {
        x,
        y,
        width,
        height
    };
}

function drawRegisteredBorderLayer(
    context,
    layer,
    source,
    drawBox
) {
    context.drawImage(
        layer,
        drawBox.x,
        drawBox.y,
        drawBox.width,
        drawBox.height
    );
}

function drawCakeBorder(
    context,
    assets,
    x,
    y,
    width,
    height,
borderColor =
    getEffectiveCakeBorderColor()
) {
    if (!assets) {
        return;
    }
    if (assets.underlay) {
    drawCakeBorder(
        context,
        assets.underlay,
        x,
        y,
        width,
        height,
        borderColor
    );
}

    const tintedBorder =
        makeTintedLayer(
            assets.strokes,
            assets.mask,
            borderColor || "#FF4FA3"
        );

    const drawBox =
        getBorderDrawBox(
            assets,
            x,
            y,
            width,
            height
        );

    const source =
        assets.strokes?.src || "";

    context.save();

    context.globalCompositeOperation =
        "source-over";

    context.globalAlpha = 1;

    drawRegisteredBorderLayer(
        context,
        tintedBorder,
        source,
        drawBox
    );


    context.restore();
}

async function loadSelectedBorderAssets(
    entryKey,
    isBento = false
) {
    builderState.ruffleUnderlay = false;

    return loadPrimaryBorderAssets(
        entryKey,
        isBento
    );
}

async function loadPrimaryBorderAssets(
    entryKey,
    isBento = false
) {
    if (
        !builderState.cakeBorderStyle
    ) {
        return {
            top: null,
            bottom: null,
            middle: null
        };
    }
if (
    usesCombinedNumberLetterBorder(
        entryKey
    )
) {
    const combined =
        await loadBorderAssets(
            entryKey,
            "combined",
            isBento
        );

    return {
        top: combined,
        bottom: null,
        middle: null
    };
}



    /*
        REGULAR CAKES
    */

    const placement =
        builderState.cakeBorderPlacement;

    const needsTop =
        placement === "top" ||
        placement === "both";

    const needsBottom =
        placement === "bottom" ||
        placement === "both";


    /*
        Two-tier cakes have an actual
        middle border asset now.
    */

    const needsMiddle =
        (
            entryKey === "tier" ||
            entryKey === "tallTier"
        ) &&
        needsTop;


    const [
        top,
        bottom,
        middle
    ] = await Promise.all([

        needsTop
            ? loadBorderAssets(
                entryKey,
                "top",
                isBento
            )
            : Promise.resolve(null),

        needsBottom
            ? loadBorderAssets(
                entryKey,
                "bottom",
                isBento
            )
            : Promise.resolve(null),

        needsMiddle
            ? loadBorderAssets(
                entryKey,
                "middle",
                isBento
            )
            : Promise.resolve(null)
    ]);


    return {
        top,
        bottom,
        middle
    };
}

const realisticExtraNameMap = {
    ribbonDecoration: "Bows",
    butterfliesDecoration: "Butterflies",
    cherriesDecoration: "Cherries",
    chocolateDripDecoration: "Chocolate-Drip",
    flowersDecoration: "Fresh-Flowers",
    goldAccentDecoration: "Metallic-Leaf-Gold",
        silverLeafDecoration:
        "Metallic-Leaf-Silver",

    pearlsDecoration: "Pearls",

    macaronsDecoration:
        "Macarons",

    discoBallsDecoration:
        "Mini-Disco-Balls"
};

function getNumberLetterExtraSlug(entry) {
    if (!entry) {
        return null;
    }

    if (entry.characterType === "Letter") {
        return `Letter-${String(
            entry.characterValue || "A"
        ).toUpperCase()}`;
    }

    return `Number-${String(
        entry.characterValue ?? "0"
    )}`;
}

function getSelectedRealisticExtraIds() {
    return builderState.decorations
        .map(
            (decoration) =>
                decoration.id
        )
        .filter(
            (id) =>
                Boolean(
                    realisticExtraNameMap[
                        id
                    ]
                )
        );
}

async function loadOptionalRealisticImage(url) {
    try {
        return await loadRealisticImage(url);
    } catch (error) {
        console.warn("Missing preview asset:", url);
        return null;
    }
}

function getOpaqueImageBounds(image) {
    const width =
        image.naturalWidth ||
        image.width;

    const height =
        image.naturalHeight ||
        image.height;

    const canvas =
        document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    const context =
        canvas.getContext(
            "2d",
            { willReadFrequently: true }
        );

    context.drawImage(
        image,
        0,
        0,
        width,
        height
    );

    const pixels =
        context.getImageData(
            0,
            0,
            width,
            height
        ).data;

    let left = width;
    let top = height;
    let right = -1;
    let bottom = -1;

    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            const alpha =
                pixels[
                    (y * width + x) * 4 + 3
                ];

            if (alpha <= 8) {
                continue;
            }

            left = Math.min(left, x);
            top = Math.min(top, y);
            right = Math.max(right, x);
            bottom = Math.max(bottom, y);
        }
    }

    if (right < left || bottom < top) {
        return null;
    }

    return {
        left,
        top,
        right,
        bottom,
        width: right - left + 1,
        height: bottom - top + 1
    };
}

function getCakeExtraShapeName(entryKey, isBento = false) {
    return getBorderShapeName(entryKey, isBento);
}

async function loadCakeExtraAssets(
    entryKey,
    isBento = false
) {
    const shapeName =
        getCakeExtraShapeName(
            entryKey,
            isBento
        );

    if (!shapeName) {
        return [];
    }

    const extraRoot =
        `${finalAssetRoot}/extras`;

    const selectedExtraIds =
        getSelectedRealisticExtraIds();

    /*
        Bento assets must use the same cache
        version as the Bento cake and borders.
    */
const extraAssetVersion =
    cakeAssetVersion;

    const loadedAssets =
        await Promise.all(
            selectedExtraIds.map(
                async (id) => {
                    const styleName =
                        id ===
                        "goldAccentDecoration"
                            ? builderState
                                .metallicLeafType ===
                                "Silver"
                                ? "Metallic-Leaf-Silver"
                                : "Metallic-Leaf-Gold"
                            : realisticExtraNameMap[
                                id
                            ];

                    if (!styleName) {
                        return null;
                    }

                    const prefix =
                        `TPJ-Extra-${styleName}-${shapeName}`;

                    let strokes =
                        await loadOptionalRealisticImage(
                            `${extraRoot}/${prefix}-Strokes.png${extraAssetVersion}`
                        );

                    const mask =
                        await loadOptionalRealisticImage(
                            `${extraRoot}/${prefix}-Mask.png${extraAssetVersion}`
                        );

                    if (!strokes) {
                        return null;
                    }

                    return {
                        id,
                        strokes,
                        mask
                    };
                }
            )
        );

    return loadedAssets.filter(Boolean);
}

async function loadNumberLetterExtraAssets(entry) {
    const shapeSlug =
        getNumberLetterExtraSlug(entry);

    if (!shapeSlug) {
        return [];
    }

    const extraRoot =
        `${finalAssetRoot}/extras`;

    const selectedExtraIds =
        getSelectedRealisticExtraIds();

    const loadedAssets =
        await Promise.all(
            selectedExtraIds.map(
                async (id) => {

                    let extraName =
                        realisticExtraNameMap[id];

                    /*
                        Gold / Silver Leaf uses
                        whichever metallic choice
                        the customer selected.
                    */
                    if (
                        id ===
                        "goldAccentDecoration"
                    ) {
                        extraName =
                            builderState
                                .metallicLeafType ===
                            "Silver"
                                ? "Metallic-Leaf-Silver"
                                : "Metallic-Leaf-Gold";
                    }

                    if (!extraName) {
                        return null;
                    }

                    const prefix =
                        `TPJ-Extra-${extraName}-${shapeSlug}`;

                    const strokes =
                        await loadOptionalRealisticImage(
                            `${extraRoot}/${prefix}-Strokes.png`
                        );

                    const mask =
                        await loadOptionalRealisticImage(
                            `${extraRoot}/${prefix}-Mask.png`
                        );

                    if (!strokes) {
                        return null;
                    }

                    return {
                        id,
                        strokes,
                        mask
                    };
                }
            )
        );

    return loadedAssets.filter(Boolean);
}

function getRealisticExtraColor(
    decorationId
) {
    const colorMap = {
        ribbonDecoration:
            builderState.bowColor,

        butterfliesDecoration:
            builderState.butterflyColor,

        cherriesDecoration:
            builderState.cherryColor,

        chocolateDripDecoration:
            builderState.dripColor,

        flowersDecoration:
            builderState.flowerColor,

        pearlsDecoration:
            builderState.pearlColor,

          macaronsDecoration:
    builderState.macaronColor
    };

    return colorMap[decorationId] || null;
}

const partialTintCompositeCache =
    new WeakMap();

function makeTintedLayerWithNaturalDetails(
    image,
    mask,
    color
) {
    const tintedLayer =
        makeTintedLayer(
            image,
            mask,
            color
        );

    if (tintedLayer === image) {
        return image;
    }

    if (
        partialTintCompositeCache.has(
            tintedLayer
        )
    ) {
        return partialTintCompositeCache.get(
            tintedLayer
        );
    }

    const width =
        image.naturalWidth ||
        image.width;

    const height =
        image.naturalHeight ||
        image.height;

    const combinedCanvas =
        document.createElement("canvas");

    combinedCanvas.width = width;
    combinedCanvas.height = height;

    const combinedContext =
        combinedCanvas.getContext("2d");

    /*
        First draw the complete original artwork.
        This preserves the natural green leaves.
    */
    combinedContext.drawImage(
        image,
        0,
        0,
        width,
        height
    );

    /*
        Then place the recolored rose-only
        mask over the original roses.
    */
    combinedContext.drawImage(
        tintedLayer,
        0,
        0,
        width,
        height
    );

    partialTintCompositeCache.set(
        tintedLayer,
        combinedCanvas
    );

    return combinedCanvas;
}

function getRenderedExtraLayer(asset) {
    const selectedColor =
        getRealisticExtraColor(
            asset.id
        );

    /*
        Metallic Leaf, Disco Balls,
        or anything else without a
        selectable recolor stays in
        its original artwork.
    */
    if (
        !selectedColor ||
        selectedColor === "original"
    ) {
        return asset.strokes;
    }

    /*
        A recolorable asset MUST have
        a proper mask.

        If it does not, fall back to
        original artwork instead of
        inventing a fake tint.
    */
    if (!asset.mask) {
        return asset.strokes;
    }

    /*
        ONE COLOR ENGINE.

        Flowers.
        Macarons.
        Chocolate Drip.
        Bows.
        Butterflies.
        Cherries.
        Pearls.
        Everything recolorable.
    */
/*
    Flowers preserve their original leaves.
    Only the rose area included in the mask
    receives the selected color.
*/
if (
    asset.id ===
        "flowersDecoration"
) {
    return makeTintedLayerWithNaturalDetails(
        asset.strokes,
        asset.mask,
        selectedColor
    );
}

return makeTintedLayer(
    asset.strokes,
    asset.mask,
    selectedColor
);
}

function getDripDrawBox(
    dripAsset,
    x,
    y,
    width,
    height
) {
    return { x, y, width, height };
}

function drawCakeDripExtra(
    context,
    assets,
    x,
    y,
    width,
    height
) {
    const dripAsset =
        assets?.find(
            (asset) =>
                asset.id ===
                "chocolateDripDecoration"
        );

    if (!dripAsset) {
        return;
    }


    const drawBox =
        getDripDrawBox(
            dripAsset,
            x,
            y,
            width,
            height
        );


    context.save();


    context.drawImage(
        getRenderedExtraLayer(
            dripAsset
        ),
        drawBox.x,
        drawBox.y,
        drawBox.width,
        drawBox.height
    );


    context.restore();
}

const cakeExtraStaggerMap = {
    pearlsDecoration: [-0.014, 0],
    ribbonDecoration: [0.014, 0],
    butterfliesDecoration: [-0.020, 0],
    goldAccentDecoration: [0.020, 0],
    flowersDecoration: [-0.010, 0],
    cherriesDecoration: [0.010, 0],
    macaronsDecoration: [-0.016, 0],
    discoBallsDecoration: [0.016, 0]
};

const cakeExtraScaleMap = {
    halfSheet: {
        macaronsDecoration: 1.78
    },

    fullSheet: {
        macaronsDecoration: 1.25
    },

    number0: { discoBallsDecoration: 1.00 },
    number1: { discoBallsDecoration: 1.00 },
    number2: { discoBallsDecoration: 1.00 },
    number3: { discoBallsDecoration: 1.00 },
    number4: { discoBallsDecoration: 1.00 },
    number5: { discoBallsDecoration: 1.00 },
    number6: { discoBallsDecoration: 1.00 },
    number7: { discoBallsDecoration: 1.00},
    number8: { discoBallsDecoration: 1.00 },
    number9: { discoBallsDecoration: 1.00 },

    letter: { discoBallsDecoration: 1.00 }
};

function getCakeForegroundExtraDrawBox(
    asset,
    x,
    y,
    width,
    height,
    shouldStagger,
    entryKey = ""
) {
const scale =
    entryKey === "tallRound" &&
    getResolvedBoardKey() === "rectangleHorizontal" &&
    asset.id === "macaronsDecoration"
        ? 0.90
        : cakeExtraScaleMap[entryKey]?.[asset.id] || 1;

    const [offsetX, offsetY] =
        shouldStagger
            ? cakeExtraStaggerMap[
                asset.id
            ] || [0, 0]
            : [0, 0];

    const adjustedWidth =
        width * scale;

    const adjustedHeight =
        height * scale;

    return {
        x:
            x +
            (width - adjustedWidth) / 2 +
            width * offsetX,
        y:
            y +
            (height - adjustedHeight) / 2 +
height * offsetY,
        width: adjustedWidth,
        height: adjustedHeight
    };
}

function drawCakeForegroundExtras(
    context,
    assets,
    x,
    y,
    width,
    height,
    preserveRegistration = false,
    entryKey = ""
) {
    if (!assets?.length) {
        return;
    }

    const foregroundAssets =
        assets.filter(
            (asset) =>
                asset.id !==
                "chocolateDripDecoration"
        );

const shouldStagger =
    !preserveRegistration &&
    foregroundAssets.length > 1;

    foregroundAssets.forEach((asset) => {
        const drawBox =
getCakeForegroundExtraDrawBox(
    asset,
    x,
    y,
    width,
    height,
    shouldStagger,
    entryKey
);

        context.save();

        context.drawImage(
            getRenderedExtraLayer(asset),
            drawBox.x,
            drawBox.y,
            drawBox.width,
            drawBox.height
        );

        context.restore();
    });
}

function drawBentoForegroundExtras(
    context,
    assets,
    image,
    transform
) {
    if (!assets?.length) {
        return;
    }

    const foregroundAssets =
        assets.filter(
            (asset) =>
                asset.id !==
                "chocolateDripDecoration"
        );

    const map = getBentoTransformMap(
        image,
        transform
    );

    const cakeYOffset =
        transform.height * 0.035;

    foregroundAssets.forEach((asset) => {
        const layer =
            getRenderedExtraLayer(asset);

        if (!layer) {
            return;
        }

        /*
            Draw the cupcake portions in
            their original positions.
        */
        context.save();
        context.beginPath();

        context.rect(
            transform.x,
            transform.y,
            transform.width,
            transform.height
        );

        traceBentoCakePath(
            context,
            map,
            false
        );

        context.clip("evenodd");

        context.drawImage(
            layer,
            transform.x,
            transform.y,
            transform.width,
            transform.height
        );

        context.restore();

        /*
            Draw only the heart-cake portion
            3.5% lower.
        */
        context.save();

        traceBentoCakePath(
            context,
            map
        );

        context.clip();

        context.drawImage(
            layer,
            transform.x,
            transform.y + cakeYOffset,
            transform.width,
            transform.height
        );

        context.restore();
    });
}

function getCupcakeExtraStyleName() {
    switch (builderState.cupcakeFrostingStyle) {
        case "low-piped-edible-image":
            return "Flat";

        case "true-rosette":
            return "Rosette";

        case "classic-tall-swirl":
            return "Swirl";

        default:
            return "Flat";
    }
}

async function loadCupcakeExtraAssets() {
    const product = getSelectedCakeProduct();

    const hasCupcakesInOrder =
        product.shape === "cupcakes" ||
        builderState.cakeProductId === "heart-5-bento" ||
        builderState.extras.some((extra) =>
            /^\d+ Gourmet Cupcakes$/.test(extra.name)
        );

    if (!hasCupcakesInOrder) {
        return [];
    }

    const styleName =
        getCupcakeExtraStyleName();

    if (!styleName) {
        return [];
    }

    const extraRoot = `${finalAssetRoot}/extras`;

    const selectedExtraIds =
        getSelectedRealisticExtraIds().filter(
            (id) => id !== "chocolateDripDecoration"
        );

    const loadedAssets = await Promise.all(
        selectedExtraIds.map(async (id) => {
            const extraName =
    id === "goldAccentDecoration"
        ? builderState.metallicLeafType === "Silver"
            ? "Metallic-Leaf-Silver"
            : "Metallic-Leaf-Gold"
        : realisticExtraNameMap[id];

            if (!extraName) {
                return null;
            }

            const strokes = await loadOptionalRealisticImage(
            `${extraRoot}/TPJ-Cupcake-Extra-${extraName}-${styleName}-Strokes.png${cakeAssetVersion}`
            );

            const mask = await loadOptionalRealisticImage(
              `${extraRoot}/TPJ-Cupcake-Extra-${extraName}-${styleName}-Mask.png${cakeAssetVersion}`
            );

            if (!strokes) {
                return null;
            }

            return {
                id,
                strokes,
                mask
            };
        })
    );

    return loadedAssets.filter(Boolean);
}

const cupcakeExtraPlacementMap = {
    pearlsDecoration: {
        x: -0.035,
        y: 0.045,
        scale: 0.96
    },

    ribbonDecoration: {
        x: 0.045,
        y: 0.025,
        scale: 0.94
    },

    butterfliesDecoration: {
        x: -0.055,
        y: -0.045,
        scale: 0.94
    },

    goldAccentDecoration: {
        x: 0.045,
        y: 0.055,
        scale: 0.96
    },

    silverLeafDecoration: {
        x: 0.045,
        y: 0.055,
        scale: 0.96
    },

    flowersDecoration: {
        x: -0.045,
        y: 0.015,
        scale: 0.94
    },

    cherriesDecoration: {
        x: 0.045,
        y: -0.025,
        scale: 0.94
    },

    /*
        Macarons move toward the upper-left.
    */
    macaronsDecoration: {
        x: -0.085,
        y: -0.025,
        scale: 0.90
    },

    /*
        Disco balls move toward the lower-right.
    */
    discoBallsDecoration: {
        x: 0.085,
        y: 0.055,
        scale: 0.86
    }
};

function drawCupcakeExtraAssets(
    context,
    assets,
    width,
    height
) {
    if (!assets?.length) {
        return;
    }

    const shouldSeparate =
        assets.length > 1;

    assets.forEach((asset) => {
        const placement =
            cupcakeExtraPlacementMap[
                asset.id
            ] || {
                x: 0,
                y: 0,
                scale: 1
            };

        /*
            A decoration remains in its original
            registered position when selected alone.
        */
        const scale =
            shouldSeparate
                ? placement.scale
                : 1;

        const drawWidth =
            width * scale;

        const drawHeight =
            height * scale;

        const drawX =
            (width - drawWidth) / 2 +
            (
                shouldSeparate
                    ? width * placement.x
                    : 0
            );

        const drawY =
            (height - drawHeight) / 2 +
            (
                shouldSeparate
                    ? height * placement.y
                    : 0
            );

        context.save();

        context.drawImage(
            getRenderedExtraLayer(asset),
            drawX,
            drawY,
            drawWidth,
            drawHeight
        );

        context.restore();
    });
}

function getRealisticFinishFiles(
    entryKey,
    isBento = false
) {
    const shapeName = isBento
        ? "Bento-Heart"
        : realisticFinishShapeMap[entryKey];

    if (!shapeName) {
        return null;
    }

    if (
        builderState.cakeFinish ===
        "Watercolor Finish"
    ) {
        return {
            type: "watercolor",

            files: [
                `TPJ-Finish-Watercolor-${shapeName}-Accent-1-Mask.png`,
                `TPJ-Finish-Watercolor-${shapeName}-Accent-2-Mask.png`
            ]
        };
    }

    if (
        builderState.cakeFinish ===
        "Palette Knife Finish"
    ) {
        return {
            type: "paletteKnife",

            files: [
                `TPJ-Finish-Palette-Knife-Abstract-${shapeName}-Accent-1-Strokes.png`,
                `TPJ-Finish-Palette-Knife-Abstract-${shapeName}-Accent-1-Mask.png`,
                `TPJ-Finish-Palette-Knife-Abstract-${shapeName}-Accent-2-Strokes.png`,
                `TPJ-Finish-Palette-Knife-Abstract-${shapeName}-Accent-2-Mask.png`
            ]
        };
    }

  if (
    builderState.cakeFinish ===
    "Vintage Piping"
) {
    const vintageShapeName = isBento
        ? "Bento-5in-Heart"
        : shapeName;

    return {
        type: "vintagePiping",

        files: [
            `TPJ-Finish-Vintage-Piping-${vintageShapeName}-Accent-1-Strokes.png`,
            `TPJ-Finish-Vintage-Piping-${vintageShapeName}-Accent-1-Mask.png`,
            `TPJ-Finish-Vintage-Piping-${vintageShapeName}-Accent-2-Strokes.png`,
            `TPJ-Finish-Vintage-Piping-${vintageShapeName}-Accent-2-Mask.png`
        ]
    };
}

    return null;
}

async function loadRealisticFinishAssets(
    entryKey,
    isBento = false
) {
    const finishDefinition =
        getRealisticFinishFiles(
            entryKey,
            isBento
        );

    if (!finishDefinition) {
        return null;
    }

const assetVersion =
    finishDefinition.type === "vintagePiping"
        ? "?v=tpj-vintage-piping-20260818-2"
        : "";

    const images = await Promise.all(
        finishDefinition.files.map(
            (file) =>
                loadOptionalRealisticImage(
                    `${finalAssetRoot}/cakes/${file}${assetVersion}`
                )
        )
    );

    if (images.some((image) => !image)) {
        return null;
    }

    return {
        type: finishDefinition.type,
        images
    };
}

function makeFlatTintedMask(
    mask,
    color
) {
    const layer =
        document.createElement("canvas");

    layer.width =
        mask.naturalWidth ||
        mask.width;

    layer.height =
        mask.naturalHeight ||
        mask.height;
        if (!color || color === "original") {
    return layer;
}

    const layerContext =
        layer.getContext("2d");

    /*
        Place the original soft-edged mask.
    */

    layerContext.drawImage(
        mask,
        0,
        0,
        layer.width,
        layer.height
    );

    /*
        Fill only the visible mask pixels
        with the selected accent color.
    */

    layerContext.globalCompositeOperation =
        "source-in";

    layerContext.fillStyle =
        color;

    layerContext.fillRect(
        0,
        0,
        layer.width,
        layer.height
    );

    layerContext.globalCompositeOperation =
        "source-over";

    return layer;
}

function drawVintageFinishLayer(
    context,
    layer,
    source,
    x,
    y,
    width,
    height
) {
    context.drawImage(
        layer,
        x,
        y,
        width,
        height
    );
}

function drawRealisticCakeFinish(
    context,
    finishAssets,
    x,
    y,
    width,
    height
) {
    if (!finishAssets) {
        return;
    }

    const accentOne =
        builderState.finishAccentOne ||
        "#FF4FA3";

    const accentTwo =
        builderState.finishAccentTwo ||
        "#F4D66E";

    context.save();

    /*
        WATERCOLOR QA MASKS
    */

    if (
        finishAssets.type ===
        "watercolor"
    ) {
        const [
            accentOneMask,
            accentTwoMask
        ] = finishAssets.images;

        const accentOneLayer =
            makeFlatTintedMask(
                accentOneMask,
                accentOne
            );

        const accentTwoLayer =
            makeFlatTintedMask(
                accentTwoMask,
                accentTwo
            );

        const isBento =
            builderState.cakeProductId ===
            "heart-5-bento";

        context.globalCompositeOperation =
            isBento
                ? "source-over"
                : "multiply";

        context.globalAlpha =
            isBento ? 0.72 : 0.78;

        context.drawImage(
            accentOneLayer,
            x,
            y,
            width,
            height
        );

        context.globalAlpha =
            isBento ? 0.62 : 0.68;

        context.drawImage(
            accentTwoLayer,
            x,
            y,
            width,
            height
        );
    }

    /*
        DIMENSIONAL STROKE-AND-MASK FINISHES
    */

    if (
        finishAssets.type ===
            "paletteKnife" ||
        finishAssets.type ===
            "vintagePiping" ||
        finishAssets.type ===
            "numberLetterPiping"
    ) {
        const [
            accentOneStrokes,
            accentOneMask,
            accentTwoStrokes,
            accentTwoMask
        ] = finishAssets.images;

        const accentOneLayer =
            makeTintedLayer(
                accentOneStrokes,
                accentOneMask,
                accentOne
            );

        const accentTwoLayer =
            makeTintedLayer(
                accentTwoStrokes,
                accentTwoMask,
                accentTwo
            );

        context.globalCompositeOperation =
            "source-over";

        context.globalAlpha = 1;

        if (
            finishAssets.type ===
            "vintagePiping"
        ) {
            drawVintageFinishLayer(
                context,
                accentOneLayer,
                accentOneStrokes.src || "",
                x,
                y,
                width,
                height
            );

            drawVintageFinishLayer(
                context,
                accentTwoLayer,
                accentTwoStrokes.src || "",
                x,
                y,
                width,
                height
            );
        } else {
            context.drawImage(
                accentOneLayer,
                x,
                y,
                width,
                height
            );

            context.drawImage(
                accentTwoLayer,
                x,
                y,
                width,
                height
            );
        }
    }

    context.restore();
}

function getEffectiveBoardColor() {
    if (
        !builderState
            .matchBoardToCakePalette
    ) {
        return builderState
            .cakeBoardColor;
    }

    return builderState
        .matchedBoardColor;
}

const realisticPreviewFitProbe =
    document.createElement("canvas");

realisticPreviewFitProbe.width = 256;

realisticPreviewFitProbe.height = 256;

const realisticPreviewFitContext =
    realisticPreviewFitProbe.getContext(
        "2d",
        {
            willReadFrequently: true
        }
    );

function fitRealisticPreviewToArtwork() {
    if (
        !realisticCakeCanvas ||
        !realisticPreviewFitContext
    ) {
        return;
    }

    const probeSize = 256;

    realisticPreviewFitContext.clearRect(
        0,
        0,
        probeSize,
        probeSize
    );

    /*
        Make a tiny copy only for measuring.
        This does NOT alter the real preview.
    */
    realisticPreviewFitContext.drawImage(
        realisticCakeCanvas,
        0,
        0,
        probeSize,
        probeSize
    );

    const pixels =
        realisticPreviewFitContext.getImageData(
            0,
            0,
            probeSize,
            probeSize
        ).data;

    let minX = probeSize;
    let minY = probeSize;
    let maxX = -1;
    let maxY = -1;

    const alphaThreshold = 12;

    for (
        let y = 0;
        y < probeSize;
        y += 1
    ) {
        for (
            let x = 0;
            x < probeSize;
            x += 1
        ) {
            const alpha =
                pixels[
                    (
                        y * probeSize +
                        x
                    ) *
                    4 +
                    3
                ];

            if (
                alpha <=
                alphaThreshold
            ) {
                continue;
            }

            minX =
                Math.min(
                    minX,
                    x
                );

            maxX =
                Math.max(
                    maxX,
                    x
                );

            minY =
                Math.min(
                    minY,
                    y
                );

            maxY =
                Math.max(
                    maxY,
                    y
                );
        }
    }

    /*
        Nothing visible.
    */
    if (
        maxX < minX ||
        maxY < minY
    ) {
        realisticCakeCanvas.style
            .transform = "none";

        return;
    }

    const contentWidth =
        maxX - minX + 1;

    const contentHeight =
        maxY - minY + 1;

    /*
        White breathing room around
        cake + board.

        Smaller = closer.
        Larger = more breathing room.
    */
    const safetyPadding = 4;

    const availableSize =
        probeSize -
        safetyPadding * 2;

    let previewScale =
        Math.min(
            availableSize /
                contentWidth,

            availableSize /
                contentHeight
        );

    /*
        Never zoom farther in than
        the close-up amount you liked.

        But allow wider scenes such as
        Double Numbers to pull back.
    */
    previewScale =
        Math.min(
            1.38,
            previewScale
        );

    previewScale =
        Math.max(
            0.72,
            previewScale
        );

    /*
        Center the ACTUAL visible artwork,
        not just the transparent canvas.
    */
    const artworkCenterX =
        (
            minX +
            maxX
        ) / 2;

    const artworkCenterY =
        (
            minY +
            maxY
        ) / 2;

    const center =
        probeSize / 2;

    const translateX =
        (
            (
                center -
                artworkCenterX
            ) *
            previewScale /
            probeSize
        ) *
        100;

    const translateY =
        (
            (
                center -
                artworkCenterY
            ) *
            previewScale /
            probeSize
        ) *
        100;

    realisticCakeCanvas.style
        .transformOrigin =
        "center center";

    realisticCakeCanvas.style
        .transform =
        `translate(${translateX.toFixed(2)}%, ${translateY.toFixed(2)}%) scale(${previewScale.toFixed(4)})`;
}

async function updateRealisticCakePreview() {
    if (!realisticCakeCanvas) return;

    const renderVersion = ++realisticRenderVersion;
    const product = getSelectedCakeProduct();
    const isBento =
        builderState.cakeProductId === "heart-5-bento";
    const isCupcakesOnly = product.shape === "cupcakes";
    const isStandalonePreview = isBento || isCupcakesOnly;

const boardKey =
    getResolvedBoardKey(product);

const boardAssets =
    boardAssetMap[boardKey] ||
    boardAssetMap.round;

const effectiveBoardColor =
    getEffectiveBoardColor();

const boardRenderAsset =
    getBoardRenderAsset(
        boardKey,
        effectiveBoardColor
    );

    const previewEntries =
    getCakePreviewEntries(product);

    const cakeUrls = previewEntries.map(
        (entry) =>
            `${finalAssetRoot}/cakes/${entry.file}${cakeAssetVersion}`
    );

    try {
        if (isStandalonePreview) {
     const [
    standaloneImage,
    cupcakeDesign,
    edibleImage,
standaloneFinishAssets,
standaloneBorderAssets,
standaloneSprinkleAssets,
standaloneExtraAssets,
bentoSimpleTextureImage,
bentoCakeColorMask
] = await Promise.all([
    loadRealisticImage(
        cakeUrls[0]
    ),

   renderCupcakeDesignCanvas()
    .catch((error) => {
        console.warn(
            "Cupcake overlay unavailable; using the complete Bento base image.",
            error
        );

        return null;
    }),

    edibleImageIsReady()
        ? loadRealisticImage(
            builderState.edibleImageUrl
        )
        : Promise.resolve(null),

    isBento
        ? loadRealisticFinishAssets(
            "heart5in",
            true
        )
        : Promise.resolve(null),
        isBento
    ? loadSelectedBorderAssets(
        "heart5in",
        true
    )
    : Promise.resolve({
        top: null,
        bottom: null
    }),
   isBento
    ? loadSelectedSprinkleAssets(
        "heart5in",
        true
    )
    : Promise.resolve({
        top: null,
        bottom: null
    }),

isBento
    ? loadCakeExtraAssets(
        "heart5in",
        true
    )
    : Promise.resolve([]),

isBento &&
builderState.cakeFinish ===
    "Simple Texture" &&
builderState.cakeCoverage === "full"
    ? loadRealisticImage(
        `${finalAssetRoot}/cakes/TPJ-Finish-Simple-Texture-Horizontal-Comb-Bento-Heart.png${cakeAssetVersion}`
    )
    : Promise.resolve(null),
    isBento
    ? loadOptionalRealisticImage(
        `${finalAssetRoot}/cakes/TPJ-Asset-008-Bento-5in-Heart-Recolor-Mask.png${cakeAssetVersion}`
    )
    : Promise.resolve(null)

]);
            if (renderVersion !== realisticRenderVersion) return;

            const context = realisticCakeCanvas.getContext("2d");
            context.clearRect(
                0,
                0,
                realisticCakeCanvas.width,
                realisticCakeCanvas.height
            );
            const standaloneScale = isBento
                ? 0.96
                : product.cupcakeCount === 4
                ? 0.94
                : 1.06;

            const standaloneOffsetY = isBento
                ? 12
                : product.cupcakeCount === 4
                ? 18
                : 8;

            const transform = drawContainedCanvasImage(
                context,
                standaloneImage,
                realisticCakeCanvas,
                standaloneScale,
                standaloneOffsetY
            );

            if (isBento) {
drawBentoColorPreview(
    context,
    standaloneImage,
    bentoCakeColorMask,
    transform
);
   drawBentoSimpleTextureAsset(
    context,
    bentoSimpleTextureImage,
    standaloneImage,
    transform
);
/*
    Vintage piping must cover the chocolate drip.
    Other finishes retain their normal layer order.
*/
const bentoUsesVintagePiping =
    standaloneFinishAssets?.type ===
        "vintagePiping";

if (bentoUsesVintagePiping) {
    drawCakeDripExtra(
        context,
        standaloneExtraAssets,
        transform.x,
        transform.y,
        transform.width,
        transform.height
    );
}

drawRealisticCakeFinish(
    context,
    standaloneFinishAssets,
    transform.x,
    transform.y,
    transform.width,
    transform.height
);

/*
    The Bento top and bottom borders require
    separate registration boxes.
*/
const bentoTopBorderBox =
    getBentoBorderDrawBox(
        transform,
        "top"
    );

const bentoBottomBorderBox =
    getBentoBorderDrawBox(
        transform,
        "bottom"
    );

/*
    Non-Vintage finishes retain the normal
    chocolate-drip layer order.
*/
if (!bentoUsesVintagePiping) {
    drawCakeDripExtra(
        context,
        standaloneExtraAssets,
        transform.x,
        transform.y,
        transform.width,
        transform.height
    );
}


if (standaloneBorderAssets?.bottom) {
    drawCakeBorder(
        context,
        standaloneBorderAssets.bottom,
        bentoBottomBorderBox.x,
        bentoBottomBorderBox.y,
        bentoBottomBorderBox.width,
        bentoBottomBorderBox.height,
     getEffectiveCakeBorderBottomColor()
    );
}


if (standaloneBorderAssets?.top) {
    drawCakeBorder(
        context,
        standaloneBorderAssets.top,
        bentoTopBorderBox.x,
        bentoTopBorderBox.y,
        bentoTopBorderBox.width,
        bentoTopBorderBox.height,
       getEffectiveCakeBorderColor()
    );
}
if (standaloneSprinkleAssets?.bottom) {
    drawCakeSprinkles(
        context,
        standaloneSprinkleAssets.bottom,
        transform.x,
        transform.y,
        transform.width,
        transform.height
    );
}

if (standaloneSprinkleAssets?.top) {
    drawCakeSprinkles(
        context,
        standaloneSprinkleAssets.top,
        transform.x,
        transform.y,
        transform.width,
        transform.height
    );
}

/*
    Extras also use the full Bento canvas.
*/
drawBentoForegroundExtras(
    context,
    standaloneExtraAssets,
    standaloneImage,
    transform
);

                drawBentoEdibleImage(
                    context,
                    edibleImage,
                    transform,
                    standaloneImage
                );
            }

            drawCupcakeSetPreview(
                context,
                cupcakeDesign,
                isBento ? "bento" : builderState.cakeProductId,
                transform,
                standaloneImage
            );
            return true;
        }

        const boardUrl =
            `${finalAssetRoot}/boards/${boardRenderAsset.imageFile}`;

        const boardMaskUrl =
            boardRenderAsset.maskFile
                ? `${finalAssetRoot}/boards/${boardRenderAsset.maskFile}`
                : null;
const [
    boardImage,
    boardMask,
    cakeImages,
    edibleImage,
    finishAssetSets,
    borderAssetSets,
    sprinkleAssetSets,
    extraAssetSets
] =
    await Promise.all([
        loadRealisticImage(
            boardUrl
        ),

        boardMaskUrl
            ? loadRealisticImage(
                boardMaskUrl
            )
            : Promise.resolve(null),


        Promise.all(
            cakeUrls.map(
                loadRealisticImage
            )
        ),

        edibleImageIsReady()
            ? loadRealisticImage(
                builderState.edibleImageUrl
            )
            : Promise.resolve(null),

      Promise.all(
    previewEntries.map(
        (entry) =>
            product.shape === "numberLetter"
                ? loadNumberLetterStyleAssets(
                    entry
                )
                : loadRealisticFinishAssets(
                    entry.key
                )
    )
),

Promise.all(
    previewEntries.map(
        (entry) =>
            loadSelectedBorderAssets(
                entry.key
            )
    )
),
Promise.all(
    previewEntries.map(
        (entry) =>
            loadSelectedSprinkleAssets(
                entry.key
            )
    )
),
Promise.all(
    previewEntries.map(
        (entry) =>
            product.shape === "numberLetter"
                ? loadNumberLetterExtraAssets(
                    entry
                )
                : loadCakeExtraAssets(
                    entry.key
                )
    )
)

    ]);
        if (renderVersion !== realisticRenderVersion) return;

        const context = realisticCakeCanvas.getContext("2d");
        context.clearRect(
            0,
            0,
            realisticCakeCanvas.width,
            realisticCakeCanvas.height
        );

const tallRoundSceneYOffset =
    previewEntries.some(
        (entry) =>
            entry.key === "tallRound"
    )
        ? 50
        : 0;

/*
    Moves the complete Tall Round + Square-board
    scene together without changing their fit.
*/
const tallRoundSquareSceneShiftY =
    boardKey === "square" &&
    tallRoundSceneYOffset
        ? 12
        : 0;
 const tallTierRectangleCanvasRoom =
    boardKey === "rectangleHorizontal" &&
    previewEntries.some(
        (entry) =>
            entry.key === "tallTier"
    )
        ? 45
        : 0;

const boardYOffset =
    (
        boardKey === "rectangleHorizontal"
            ? 260
            : 0
    ) +
    tallRoundSceneYOffset +
    tallRoundSquareSceneShiftY +
    tallTierRectangleCanvasRoom;

const boardVariant =
    getBoardArtworkVariant(
        boardRenderAsset,
        effectiveBoardColor
    );

const boardDrawBox =
    getBoardDrawBox(
        boardKey,
        boardVariant,
        getBoardSceneKey(
            product,
            previewEntries
        ),
        boardYOffset
    );

/*
    The special Square-board draw box handles its
    own position, so apply the same scene shift here.
*/
boardDrawBox.y +=
    tallRoundSquareSceneShiftY;


if (
    boardRenderAsset.mode === "direct"
) {
    context.drawImage(
        boardImage,
        boardDrawBox.x,
        boardDrawBox.y,
        boardDrawBox.width,
        boardDrawBox.height
    );
} else {
    drawRecoloredAsset(
        context,
        boardImage,
        boardMask,
        effectiveBoardColor,
        boardDrawBox.x,
        boardDrawBox.y,
        boardDrawBox.width,
        boardDrawBox.height
    );
}
previewEntries.forEach((entry, index) => {
    const cakeImage = cakeImages[index];

    const placement =
        entry.placement ||
        cakePlacements[entry.key]?.[boardKey] ||
        cakePlacements[entry.key]?.round ||
        [0, 0, 1];

let [x, originalY, scale] =
    placement;

/*
    SINGLE NUMBER / LETTER + SQUARE BOARD

    The individual 0–9 / A placements are already
    tuned separately, so preserve those differences.

    Shrink the complete cake assembly 15%
    around its existing center.
*/
if (
    boardKey === "square" &&
    product.shape === "numberLetter" &&
    product.characterCount === 1
) {
    const singleCharacterShrink = 0.70;

    const originalSize =
        getContainedAssetSize(
            cakeImage,
            scale
        );


    // Keep the smaller character horizontally centered
    x +=
        originalSize.width *
        (1 - singleCharacterShrink) /
        2;

    scale *= singleCharacterShrink;

    // Move the Single character toward the middle/front
    originalY += 425;
}
/*
    SINGLE LETTER A ONLY:
    push it farther back.
*/
if (
    boardKey === "square" &&
    product.shape === "numberLetter" &&
    product.characterCount === 1 &&
    entry.key === "letter"
) {
    originalY -= 110;
}

/*
    DOUBLE NUMBER / LETTER
    Gold + Black boards only.

    Board position stays exactly where it is.
    Only the actual number / letter cakes shrink.
*/
if (
    boardKey === "letterNumber" &&
    product.shape === "numberLetter" &&
    product.characterCount === 2
) {
    const oldSize =
        getContainedAssetSize(
            cakeImage,
            scale
        );

    const doubleCharacterShrink = 0.75;

    const newScale =
        scale * doubleCharacterShrink;

    const newSize =
        getContainedAssetSize(
            cakeImage,
            newScale
        );

    x +=
        (oldSize.width - newSize.width) / 2;

    originalY +=
        (oldSize.height - newSize.height) / 2;

    scale = newScale;
}
/*
    Gold + Black Double Number/Letter only:
    move the actual cakes down slightly.
*/
if (
    boardKey === "letterNumber" &&
    product.shape === "numberLetter" &&
    product.characterCount === 2 &&
    ["gold", "black"].includes(boardVariant)
) {
    originalY += 45;
}
const cakeBoardSeatOffset = 24;

const squareBoardColorCakeOffset =
    boardKey === "square" &&
    entry.key === "round" &&
    ["silver", "gold", "black"].includes(boardVariant)
        ? 25
        : 0;


/*
    Tall 5-inch Heart:
    move the complete cake assembly slightly
    farther back on every board.
*/
const tallFiveInHeartPushBack =
    boardKey === "rectangleHorizontal" &&
    entry.key === "tallHeart5in"
        ? (
            ["silver", "gold", "black"].includes(boardVariant)
                ? -55
                : -35
        )
        : 0;


/*
    Standard Heart + Square board:
    metallic board colors need the cake
    slightly farther back.

    White / Match stay untouched.
*/
const standardHeartMetallicPushBack =
    entry.key === "heart" &&
     boardKey === "rectangleHorizontal"&&
    ["silver", "gold", "black"].includes(boardVariant)
        ? -35
        : 0;
/*
    Rectangle-board cakes sit farther back
    on the board.

    This moves the COMPLETE cake assembly:
    cake, finish, borders, drip, sprinkles,
    and extras.

    The Rectangle board itself does NOT move.
*/
const rectangleCakePushBack =
    boardKey === "rectangleHorizontal" &&
    [
        "round",
        "tallRound",
        "heart",
        "tallHeart",
        "star",
        "tallStar",
        "square",
        "tallSquare",
        "halfSheet",
        "fullSheet",
        "tier",
        "tallTier"
   ].includes(entry.key)
    ? (entry.key === "tallTier" ? -65 : -45)
    : 0;



const y =
    originalY +
    cakeBoardSeatOffset +
    squareBoardColorCakeOffset +
    tallFiveInHeartPushBack +
    standardHeartMetallicPushBack +
    rectangleCakePushBack;

    const size = getContainedAssetSize(
        cakeImage,
        scale
    );
    const isCoveragePreview =
    builderState.cakeCoverage !== "full" &&
    cakeSupportsCoverage(product);

const coverageMask =
    isCoveragePreview
        ? getCoverageButtercreamMask(
            cakeImage
        )
        : cakeImage;

if (isCoveragePreview) {
    context.drawImage(
        cakeImage,
        x,
        y + boardYOffset,
        size.width,
        size.height
    );
}

    if (product.shape === "tier") {
    drawTwoTierColors(
        context,
        cakeImage,
        x,
        y + boardYOffset,
        size.width,
        size.height,
        coverageMask

    );


} else {
    const isLayeredNumberLetter =
        product.shape === "numberLetter" &&
        builderState.numberLetterStyle ===
            "Layered Piped";

    if (isLayeredNumberLetter) {
        /*
            The layered base contains exposed
            sponge, so it must retain its
            original baked-cake color.
        */

        context.drawImage(
            cakeImage,
            x,
            y + boardYOffset,
            size.width,
            size.height
        );
    } else {
        const selectedCakeColor =
            product.shape === "numberLetter"
                ? index === 0
                    ? builderState.characterOneColor
                    : builderState.characterTwoColor
                : builderState.mainCakeColor;

drawRecoloredAsset(
    context,
    cakeImage,
    coverageMask,
    getLightenedCakePreviewColor(
        selectedCakeColor
    ),
    x,
    y + boardYOffset,
    size.width,
    size.height,
    getCakeSurfaceDetailPower()
);
    }


}


    /*
        This MUST remain inside the loop because


    /*
        This MUST remain inside the loop because
        x, y, and size only exist inside this loop.
    */

const finishAssets =
    finishAssetSets[index];

const usesVintagePiping =
    finishAssets?.type ===
        "vintagePiping";

/*
    Vintage piping must cover the chocolate drip.
    Regular coating borders are drawn afterward
    and therefore also cover the drip.
*/
if (usesVintagePiping) {
    drawCakeDripExtra(
        context,
        extraAssetSets[index],
        x,
        y + boardYOffset,
        size.width,
        size.height
    );
}

drawRealisticCakeFinish(
    context,
    finishAssets,
    x,
    y + boardYOffset,
    size.width,
    size.height
);

if (!usesVintagePiping) {
    drawCakeDripExtra(
        context,
        extraAssetSets[index],
        x,
        y + boardYOffset,
        size.width,
        size.height
    );
}


const borderAssets =
    borderAssetSets[index];

if (borderAssets?.bottom) {
    drawCakeBorder(
        context,
        borderAssets.bottom,
        x,
        y + boardYOffset,
        size.width,
        size.height,
getEffectiveCakeBorderBottomColor()
    );
}

if (borderAssets?.top) {
    drawCakeBorder(
        context,
        borderAssets.top,
        x,
        y + boardYOffset,
        size.width,
        size.height,
      getEffectiveCakeBorderColor()
    );
}
if (borderAssets?.middle) {
    drawCakeBorder(
        context,
        borderAssets.middle,
        x,
        y + boardYOffset,
        size.width,
        size.height,
        getEffectiveCakeBorderColor()
    );
}
const sprinkleAssets =
    sprinkleAssetSets[index];
  const bottomSprinkleYOffset =
    entry.key === "tier"
        ? -size.height * 0.025
        : 0;

if (sprinkleAssets?.bottom) {
    drawCakeSprinkles(
        context,
        sprinkleAssets.bottom,
        x,
      y +
    boardYOffset +
    bottomSprinkleYOffset,
        size.width,
        size.height
    );
}

if (sprinkleAssets?.middle) {
    drawCakeSprinkles(
        context,
        sprinkleAssets.middle,
        x,
        y + boardYOffset,
        size.width,
        size.height
    );
}

if (sprinkleAssets?.top) {
    drawCakeSprinkles(
        context,
        sprinkleAssets.top,
        x,
        y + boardYOffset,
        size.width,
        size.height
    );
}
/*
    Bows, butterflies, cherries,
    flowers, leaf and pearls sit above
    the border.
*/

drawCakeForegroundExtras(
    context,
    extraAssetSets[index],
    x,
    y + boardYOffset,
    size.width,
    size.height,
    true,
    entry.key
);

});
        if (edibleImage) {
            previewEntries.forEach((entry, index) => {
                const cakeImage = cakeImages[index];
                const placement =
                    entry.placement ||
                    cakePlacements[entry.key]?.[boardKey] ||
                    cakePlacements[entry.key]?.round ||
                    [0, 0, 1];

let [x, originalY, scale] =
    placement;

if (
    boardKey === "square" &&
    product.shape === "numberLetter" &&
    product.characterCount === 1
) {
    const oldSize =
        getContainedAssetSize(
            cakeImage,
            scale
        );

    const newScale =
        scale * 0.85;

    const newSize =
        getContainedAssetSize(
            cakeImage,
            newScale
        );

    x +=
        (oldSize.width - newSize.width) / 2;

    originalY +=
        (oldSize.height - newSize.height) / 2;

    scale = newScale;
}
                const size = getContainedAssetSize(
                    cakeImage,
                    scale
                );

                drawEdibleImageInArea(
                    context,
                    edibleImage,
                    getEdibleImageArea(
                        product,
                        x,
                        originalY + boardYOffset,
                        size.width,
                        size.height
                    )
                );
            });
        }
        fitRealisticPreviewToArtwork();
        return true;
 } catch (error) {
    if (
        renderVersion ===
        realisticRenderVersion
    ) {
        const context =
            realisticCakeCanvas.getContext(
                "2d"
            );

        context.clearRect(
            0,
            0,
            realisticCakeCanvas.width,
            realisticCakeCanvas.height
        );
    }

    console.error(
        "The realistic cake preview could not be rendered.",
        error
    );
    return false;
}
}

const cupcakeFoundationMap = {
    paper: [
        "TPJ-Asset-041-Standard-Pleated-Paper-Unfrosted-Cupcake.png",
        "TPJ-Asset-041-Standard-Pleated-Paper-Liner-Recolor-Mask.png",
        "paper-Frosting-Compatible-Foundation.png"
    ],

    "metallic-pleated": [
        "TPJ-Asset-043-Metallic-Foil-Pleated-Unfrosted-Cupcake.png",
        "TPJ-Asset-043-Metallic-Foil-Pleated-Liner-Recolor-Mask.png",
        "metallic-pleated-Frosting-Compatible-Foundation.png"
    ],

    "rigid-cup": [
        "TPJ-Asset-042-Rigid-Foil-Cup-Unfrosted-Cupcake.png",
        "TPJ-Asset-042-Rigid-Foil-Baking-Cup-Recolor-Mask.png",
        "rigid-cup-Frosting-Compatible-Foundation.png"
    ]
};

function getCupcakeFrostingFiles(liner, style) {
    if (style === "classic-tall-swirl") {
        return [
            `TPJ-Asset-044-ClassicTallSwirl-${liner}-Frosting.png`,
            `TPJ-Asset-044-ClassicTallSwirl-${liner}-Recolor-Mask.png`
        ];
    }

    if (style === "true-rosette") {
        return [
            "TPJ-Asset-045-TrueRosette-Frosting.png",
            "TPJ-Asset-045-TrueRosette-Recolor-Mask.png"
        ];
    }

    if (style === "low-piped-edible-image") {
        return [
            `TPJ-Asset-046-LowPipedEdibleImage-${liner}-Frosting.png`,
            `TPJ-Asset-046-LowPipedEdibleImage-${liner}-Recolor-Mask.png`
        ];
    }

    return null;
}

async function renderCupcakeDesignCanvas() {
    const liner = builderState.cupcakeLinerStyle || "paper";
    const foundationFiles =
        cupcakeFoundationMap[liner] || cupcakeFoundationMap.paper;
    const frostingFiles = getCupcakeFrostingFiles(
        liner,
        builderState.cupcakeFrostingStyle
    );

    const linerRoot = `${finalAssetRoot}/cupcakes/liners`;
    const frostingRoot = `${finalAssetRoot}/cupcakes/frosting`;
    const foundationUrl = frostingFiles
        ? `${frostingRoot}/${foundationFiles[2]}`
        : `${linerRoot}/${foundationFiles[0]}`;

    const [foundation, linerMask, frosting, frostingMask] =
        await Promise.all([
            loadRealisticImage(foundationUrl),
            loadRealisticImage(`${linerRoot}/${foundationFiles[1]}`),
            frostingFiles
                ? loadRealisticImage(`${frostingRoot}/${frostingFiles[0]}`)
                : Promise.resolve(null),
            frostingFiles
                ? loadRealisticImage(`${frostingRoot}/${frostingFiles[1]}`)
                : Promise.resolve(null)
        ]);

    const canvas = document.createElement("canvas");
    canvas.width = foundation.naturalWidth;
    canvas.height = foundation.naturalHeight;

    const context = canvas.getContext("2d");
    context.drawImage(foundation, 0, 0, canvas.width, canvas.height);

    if (builderState.cupcakeLinerColor !== "original") {
        const linerTint = makeTintedLayer(
            foundation,
            linerMask,
            builderState.cupcakeLinerColor
        );
        context.drawImage(linerTint, 0, 0, canvas.width, canvas.height);
    }

    if (frosting && frostingMask) {
        context.drawImage(frosting, 0, 0, canvas.width, canvas.height);

        if (builderState.cupcakeFrostingColor !== "original") {
            const frostingTint = makeTintedLayer(
                frosting,
                frostingMask,
                builderState.cupcakeFrostingColor
            );
            context.drawImage(frostingTint, 0, 0, canvas.width, canvas.height);
        }

        if (
            getSelectedCakeProduct().shape === "cupcakes" &&
            builderState.cupcakeFrostingStyle ===
                "low-piped-edible-image" &&
            edibleImageIsReady()
        ) {
            const edibleImage = await loadRealisticImage(
                builderState.edibleImageUrl
            );

            drawEdibleImageInArea(
                context,
                edibleImage,
                {
                    centerX: canvas.width * 0.5,
                    centerY: canvas.height * 0.255,
                    width: canvas.width * 0.3,
                    height: canvas.height * 0.22
                }
            );
        }

    }

    /*
        The selected Cake Details are drawn even
        before an icing style is selected.
    */
    const cupcakeExtraAssets =
        await loadCupcakeExtraAssets();

    drawCupcakeExtraAssets(
        context,
        cupcakeExtraAssets,
        canvas.width,
        canvas.height
    );

    return canvas;
}

const cupcakeSetLayouts = {
    bento: {
        slots: [
            [772, 670, 268, -0.03],
            [986, 705, 262, 0.035],
            [724, 855, 268, -0.02],
            [949, 898, 260, 0.04]
        ]
    },
    "cupcakes-4": {
        slots: [
            [459, 662, 430, -0.035],
            [801, 723, 420, 0.035],
            [384, 906, 425, -0.04],
            [749, 971, 415, 0.04]
        ]
    },
    "cupcakes-8": {
        slots: [
            [402, 510, 300, -0.025], [644, 535, 297, -0.01],
            [887, 554, 293, 0.01], [1129, 576, 286, 0.025],
            [351, 695, 300, -0.035], [604, 721, 297, -0.015],
            [861, 743, 293, 0.01], [1124, 768, 286, 0.03]
        ]
    },
    "cupcakes-12": {
        slots: [
            [406, 459, 250, -0.025], [622, 477, 247, -0.01],
            [842, 495, 245, 0.01], [1063, 516, 240, 0.025],
            [364, 606, 250, -0.035], [591, 625, 247, -0.015],
            [818, 645, 245, 0.01], [1046, 666, 240, 0.03],
            [320, 761, 250, -0.04], [556, 784, 247, -0.02],
            [792, 803, 245, 0.01], [1029, 826, 240, 0.035]
        ]
    }
};

function drawCupcakeSetPreview(
    context,
    cupcakeDesign,
    layoutKey,
    transform,
    sourceImage
) {
    const layout =
        cupcakeSetLayouts[layoutKey];

    if (!layout || !cupcakeDesign) {
        return;
    }

    /*
        getOpaqueImageBounds already exists in
        your file. Do not add another copy.
    */
    const visibleBounds =
        getOpaqueImageBounds(
            cupcakeDesign
        );

    const sourcePadding = Math.max(
        8,
        Math.round(
            cupcakeDesign.width * 0.015
        )
    );

    const sourceX = visibleBounds
        ? Math.max(
            0,
            visibleBounds.left -
                sourcePadding
        )
        : 60;

    const sourceY = visibleBounds
        ? Math.max(
            0,
            visibleBounds.top -
                sourcePadding
        )
        : 100;

    const sourceRight = visibleBounds
        ? Math.min(
            cupcakeDesign.width,
            visibleBounds.right +
                sourcePadding + 1
        )
        : cupcakeDesign.width - 60;

    const sourceBottom = visibleBounds
        ? Math.min(
            cupcakeDesign.height,
            visibleBounds.bottom +
                sourcePadding + 1
        )
        : cupcakeDesign.height - 70;

    const sourceWidth =
        sourceRight - sourceX;

    const sourceHeight =
        sourceBottom - sourceY;

    const sourceAspect =
        sourceHeight / sourceWidth;

    context.save();

    context.translate(
        transform.x,
        transform.y
    );

    context.scale(
        transform.width /
            sourceImage.naturalWidth,
        transform.height /
            sourceImage.naturalHeight
    );

    layout.slots.forEach(
        ([
            centerX,
            centerY,
            size,
            rotation
        ]) => {
            context.save();

            context.translate(
                centerX,
                centerY
            );

            context.rotate(rotation);

            const destinationHeight =
                size * sourceAspect;

            context.drawImage(
                cupcakeDesign,
                sourceX,
                sourceY,
                sourceWidth,
                sourceHeight,
                -size / 2,
                -destinationHeight * 0.52,
                size,
                destinationHeight
            );

            context.restore();
        }
    );

    context.restore();
}
return {getSelectedCakeProduct,clampNumber,mixHexColor,normalizeHexColor,cakeSupportsCoverage,traceBentoCakePath,getCoverageButtercreamMask,getBorderShapeName,loadOptionalRealisticImage,cakeAssetVersion,getOpaqueImageBounds,renderCupcakeDesignCanvas,updateRealisticCakePreview,edibleImageIsReady,borderStyleNameMap,getEffectiveCakeBorderColor,getEffectiveCakeBorderBottomColor,invalidate(){realisticRenderVersion+=1;}};
}
return {create,defaultProducts,defaultState};})();
