import { GeistMono_100Thin, GeistMono_500Medium } from "@expo-google-fonts/geist-mono";
import type { TextStyle, ViewStyle } from "react-native";

const fonts = {
    regular: 'Geist_400Regular',
    medium: 'Geist_500Medium',
    semibold: 'Geist_600SemiBold',
    bold: 'Geist_700Bold',
    mono: 'GeistMono_500Medium',
    monoSemibold: 'GeistMono_600SemiBold'
};

const fontFamily = fonts.regular;

const colors = {
    controlBorder: "#E3E8ED",
    cardBorderColor: '#E3E8ED',
    labelColor: '#5E6B78',
    cardBackgroundColor: '#FFFFFF',
    positive: '#0E9F6E',
    negative: '#D93F3F',
    pageBackground: '#F4F6F8',


    ink: '#0F1A24',
    prose: '#2B3641',
    mutedText: '#5E6B78', 
    positiveSoft: '#E6F5EF', 
    negativeSoft: '#FBEBEB', 
    onDark: '#FFFFFF',

    positiveText: '#0A7A55',
    negativeText: '#B83232',

    strongBuy: '#08724F',
    hold: '#C9D1D9',
    strongSell: '#A12A2A',
};

const spacing = {
    formRowgap: 20,
    pageHorizontalMargin: 28,
    sectionTopMargin: 20,
    cardPadding: 20,

    cardGap: 20,
    cardInnerGap: 14,
    rowPadding: 10,
    titleGap: 12,
}

const radii = {
    cardRadius: 14,
    controlRadius: 10,
    tileRadius: 8,
    pill: 999,
    
}
export const theme = {
    fonts,
    colors,
    spacing,
    radii,
    typography:{
        labelSize:14,
        labelWeight: "500" as const,
        labelFamily: fonts.medium,
    },
    sizes:{
        controlHeight: 38,
        sidebarWidth: 220,
        rightRailWidth: 360,
        contentMaxWidth: 1320,
        chartHeight: 320,
        chartHeightMobile: 240,
        searchWidth: 260,
        iconButton: 36,
        avatar: 32,
        logoTile: 52,
    },
    subtitle:{
        fontFamily,
        lineHeight: 20,
        fontSize: 13,
        fontWeight: "400", 
        color: 'colors.mutedText', 
        paddingHorizontal: 28, 
        paddingTop: 0, 
        paddingBottom: 20,
    }satisfies TextStyle,

    text: {
        brand:       { fontFamily: fonts.bold, fontSize: 18, color: colors.positiveText },
        navItem:     { fontFamily: fonts.medium, fontSize: 14, color: colors.labelColor },
        crumbs:      { fontFamily, fontSize: 13, color: colors.mutedText },
        crumbsActive:{ fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },

        subtitle:    { fontFamily, fontSize: 13, lineHeight: 20, color: colors.mutedText },
        label:       { fontFamily: fonts.medium, fontSize: 14, color: colors.labelColor },

        price:       { fontFamily: fonts.monoSemibold, fontSize: 40, lineHeight: 44, letterSpacing: -0.8, color: colors.ink },
        priceMobile: { fontFamily: fonts.monoSemibold, fontSize: 32, lineHeight: 36, letterSpacing: -0.6, color: colors.ink },
        change:      { fontFamily: fonts.monoSemibold, fontSize: 13 },
        companyName: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 26, color: colors.ink },

        cardTitle:   { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
        groupLabel:  { fontFamily: fonts.semibold, fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase', color: colors.mutedText },
        tag:         { fontFamily: fonts.semibold, fontSize: 11, letterSpacing: 0.2, color: colors.mutedText },

        consensus:   { fontFamily: fonts.bold, fontSize: 24, color: colors.positiveText },
        verdict:     { fontFamily: fonts.bold, fontSize: 20, color: colors.ink },

        body:        { fontFamily, fontSize: 14, lineHeight: 21, color: colors.prose },
        rowLabel:    { fontFamily, fontSize: 13, color: colors.labelColor },
        value:       { fontFamily: fonts.mono, fontSize: 13, color: colors.ink, fontVariant: ['tabular-nums'] },
        statLabel:   { fontFamily, fontSize: 12, color: colors.mutedText },
        statValue:   { fontFamily: fonts.mono, fontSize: 15, color: colors.ink, fontVariant: ['tabular-nums'] },

        button:      { fontFamily: fonts.semibold, fontSize: 14, color: colors.ink },
        segment:     { fontFamily: fonts.semibold, fontSize: 12, color: colors.mutedText },
        link:        { fontFamily: fonts.semibold, fontSize: 14, color: colors.positiveText },

        small:       { fontFamily, fontSize: 13, lineHeight: 19, color: colors.mutedText },
        caption:     { fontFamily, fontSize: 12, lineHeight: 17, color: colors.mutedText },
        axis:        { fontFamily: fonts.mono, fontSize: 10, color: colors.mutedText },
        pill:        { fontFamily: fonts.bold, fontSize: 11 }
    }satisfies Record<string, TextStyle>,
    card: {
        backgroundColor: colors.cardBackgroundColor,
        borderWidth: 1,
        borderColor: colors.cardBorderColor,
        borderRadius: radii.cardRadius,
        padding: spacing.cardPadding,
        gap: spacing.cardInnerGap,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    } satisfies ViewStyle,
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.rowPadding,
    }satisfies ViewStyle,
    rowDivider:{
        borderTopWidth: 1,
        borderTopColor: colors.cardBorderColor,
    }
};