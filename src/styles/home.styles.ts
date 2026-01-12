import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0b141a',
    },

    /* ---------- Search Wrapper ---------- */
    searchWrapper: {
        paddingHorizontal: 15,
        paddingTop: 10,
        paddingBottom: 12, // 🔥 space between search and filters
    },

    searchContainer: {
        backgroundColor: '#202c33',
        borderRadius: 25,
        paddingHorizontal: 15,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },

    searchIcon: {
        width: 16,
        height: 16,
        resizeMode: 'contain',
    },

    searchTextInput: {
        flex: 1,
        color: '#e9edef',
        fontSize: 16,
        marginLeft: 10,
        padding: 0,
    },

    /* ---------- Filters ---------- */
    filterContainer: {
        paddingLeft: 28,
        paddingRight: 12,
        paddingBottom: 12,
    },

    chip: {
        backgroundColor: '#202c33',
        paddingHorizontal: 14,
        height: 28,
        borderRadius: 18,
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    activeChip: {
        backgroundColor: '#0c6145',
    },

    chipText: {
        color: '#8696a0',
        fontSize: 14,
        fontWeight: '500',
    },

    activeChipText: {
        color: '#00a884',
    },

    /* ---------- Chat Item ---------- */
    chatItem: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        paddingVertical: 10,
        alignItems: 'center',
    },

    avatar: {
        width: 55,
        height: 55,
        borderRadius: 27.5,
    },

    chatDetails: {
        flex: 1,
        marginLeft: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: '#202c33',
        paddingBottom: 6,
    },

    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    chatName: {
        color: '#e9edef',
        fontSize: 16,
        fontWeight: 'bold',
        flex: 1,
        marginRight: 6,
    },

    chatTime: {
        color: '#8696a0',
        fontSize: 12,
    },

    activeTime: {
        color: '#25d366',
    },

    chatFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },

    lastMessage: {
        color: '#8696a0',
        fontSize: 14,
        flex: 1,
        marginRight: 8,
    },

    starIcon: {
        color: '#ffd700',
        fontSize: 14,
        marginRight: 6,
    },

    unreadBadge: {
        backgroundColor: '#25d366',
        borderRadius: 12,
        minWidth: 22,
        paddingHorizontal: 6,
        height: 22,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-end',
    },

    unreadText: {
        color: '#0b141a',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
