import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AmountField from '@components/inputs/AmountField'
import BaseBottomSheet from './BaseBottomSheet'
import AppButton from '@components/AppButton'
import { Poppins } from '@themes/Fonts'
import Colors from '@themes/Colors'
type FilterBottomSheetProps = {
    visible?: boolean
    onClose?: () => void
    onLeftBtnPress?: () => void,
    onRightBtnPress?: () => void,
}
type OptionConatinerProps = {
    title: string
    onPress?: () => void
    selected?: boolean
}
const OptionContainer = ({ title, onPress, selected }: OptionConatinerProps) => {
    return (
        <TouchableOpacity style={[styles.optionsContainer, { borderColor: selected ? Colors.primary : undefined, borderWidth: selected ? 2 : 0 }]} onPress={onPress} activeOpacity={0.7}>
            <Text style={selected ? styles.optionSelecteTxt : styles.optionsTxt}>{title}</Text>
        </TouchableOpacity>
    )
}
type PropertCategories = { id: number, title: string }
const propertyCategory: Array<PropertCategories> = [
    { id: 1, title: "Villa" },
    { id: 2, title: "Studio" },
    { id: 3, title: "Flat" },
    { id: 4, title: "Commercial" },
    { id: 5, title: "Apartment" },
]
const propertType = [
    { id: 1, title: "Buy" },
    { id: 2, title: "Rent" },
    { id: 3, title: "Lease" },
]

const FilterBottomSheetDialog = ({ visible, onClose, onLeftBtnPress, onRightBtnPress }: FilterBottomSheetProps) => {
    const [propertyType, setPropertyType] = useState<number[]>([])
    const [propertyCategoriesSelection, setPropertyCategoriesSelection] = useState<number[]>([])
    const [startingPriceRange, setStartingPriceRange] = useState("")
    const [uptopriceRangeUpto, setUptoPriceRange] = useState("")

    const togglePropertyType = (id: number) => {
        setPropertyType((prev) =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        )
    }

    const togglePropertyCategory = (id: number) => {
        setPropertyCategoriesSelection((prev) =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        )
    }
    return (
        <BaseBottomSheet isVisible={visible} onClose={onClose}>
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Filters</Text>
                <>
                    <Text style={styles.heading}>Property Type</Text>
                    <View style={styles.optionGroupContainer}>
                        {propertType.map((item) => (<OptionContainer key={item.id} title={item?.title} onPress={() => togglePropertyType(item.id)} selected={propertyType.includes(item.id)} />))}
                    </View>
                </>
                <>
                    <Text style={styles.heading}>Price Range</Text>
                    <View style={styles.pricRangeContainer}>
                        <AmountField
                            value={startingPriceRange}
                            onChangeText={setStartingPriceRange}
                            inputWrapperStyle={{ backgroundColor: Colors.secondary, }}
                            label='From' inputContainerStyle={{ flex: 2 }}
                            labelStyle={{ fontFamily: Poppins.medium, fontSize: 12 }}
                        />

                        <AmountField value={uptopriceRangeUpto}
                            onChangeText={setUptoPriceRange}
                            inputWrapperStyle={{ backgroundColor: Colors.secondary, }}
                            label='To' inputContainerStyle={{ flex: 2 }}
                            labelStyle={{ fontFamily: Poppins.medium, fontSize: 12 }}
                        />
                    </View>
                </>
                <>
                    <Text style={styles.heading}>Property Category</Text>
                    <View style={styles.optionGroupContainer}>
                        {propertyCategory.map((item) => (<OptionContainer key={item.id} title={item?.title} onPress={() => togglePropertyCategory(item.id)} selected={propertyCategoriesSelection.includes(item.id)} />))}
                    </View>
                </>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 60 }}>
                    <AppButton title='Clear all' style={styles.clearBtn} titleStyle={{ color: Colors.black }} onPress={onLeftBtnPress ?? onClose} />
                    <AppButton title='Show result' style={{ width: "45%" }} onPress={onRightBtnPress ?? onClose} />
                </View>
            </ScrollView>
        </BaseBottomSheet>
    )
}
export default FilterBottomSheetDialog

const styles = StyleSheet.create({
    title: {
        fontFamily: Poppins.semibold,
        fontSize: 20,
    },
    heading: {
        fontFamily: Poppins.semibold,
        fontSize: 16,
        color: Colors.primary
    },
    optionGroupContainer: { flexDirection: "row", marginTop: 12, marginBottom: 30, flexWrap: "wrap", gap: 15 },
    optionsContainer: {
        borderRadius: 8,
        backgroundColor: Colors.secondary,
        width: "30%",
        justifyContent: "center",
        alignItems: "center",
        height: 40

    }, optionsTxt: {
        fontFamily: Poppins.regular,
        fontSize: 14,
    },
    pricRangeContainer: { flexDirection: "row", gap: 14, marginBottom: 30, marginTop: 8 },
    optionSelecteTxt: {
        fontFamily: Poppins.semibold,
        fontSize: 14,
        color: Colors.primary
    },
    clearBtn: { width: "45%", backgroundColor: Colors.white, borderColor: Colors.lightBlack, borderWidth: 1 }
})