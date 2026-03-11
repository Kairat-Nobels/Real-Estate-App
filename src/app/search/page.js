"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Flex, Box, Text, Icon } from "@chakra-ui/react";
import { BsFilter } from "react-icons/bs";
import SearchFilters from "@/components/SearchFilters";
import Property from "@/components/Property";
import noresult from "../../../assets/noresult.svg";
import { baseUrl, fetchApi } from "../../../utils/fetchApi";

const Search = () => {
  const [searchFilter, setSearchFilters] = useState(false);
  const [properties, setProperties] = useState([]);

  const searchParams = useSearchParams();

  const purpose = searchParams.get("purpose") || "for-rent";
  const rentFrequency = searchParams.get("rentFrequency") || "yearly";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const roomsMin = searchParams.get("roomsMin") || "";
  const bathsMin = searchParams.get("bathsMin") || "";
  const areaMax = searchParams.get("areaMax") || "";
  const locationExternalIDs = searchParams.get("locationExternalIDs") || "6901";
  const categoryExternalID = searchParams.get("categoryExternalID") || "4";
  const furnishingStatus = searchParams.get("furnishingStatus") || "";

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const params = new URLSearchParams({
          location_external_id: locationExternalIDs,
          purpose,
          hitsPerPage: "25",
          page: "0",
          category: "residential",
          category_external_id: categoryExternalID,
        });

        if (purpose === "for-rent" && rentFrequency) {
  params.append("rent_frequency", rentFrequency);
}
        if (roomsMin) params.append("rooms", roomsMin);
        if (bathsMin) params.append("baths", bathsMin);
        if (minPrice) params.append("min_price", minPrice);
        if (maxPrice) params.append("max_price", maxPrice);
        if (areaMax) params.append("max_area", areaMax);
        if (furnishingStatus) params.append("furnishingStatus", furnishingStatus);

        const data = await fetchApi(`${baseUrl}/search/property?${params.toString()}`);

        console.log("search data", data);

        setProperties(data?.datan?.hits || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        console.error("Response data:", error?.response?.data);
        setProperties([]);
      }
    };

    fetchProperties();
  }, [
    purpose,
    rentFrequency,
    minPrice,
    maxPrice,
    roomsMin,
    bathsMin,
    areaMax,
    locationExternalIDs,
    categoryExternalID,
    furnishingStatus,
  ]);

  return (
    <Box>
      <Flex
        cursor="pointer"
        bg="green.100"
        borderBottom="1px"
        borderColor="gray.200"
        p="2"
        fontWeight="black"
        fontSize="lg"
        justifyContent="center"
        alignItems="center"
        onClick={() => setSearchFilters(!searchFilter)}
      >
        <Text>Search Property by filters</Text>
        <Icon paddingLeft="2" w="7" as={BsFilter} />
      </Flex>

      {searchFilter && <SearchFilters />}

      <Text fontSize="2xl" p="4" fontWeight="bold">
        Properties {purpose}
      </Text>

      <Flex flexWrap="wrap">
        {properties.map((property) => (
          <Property property={property} key={property.externalID || property.id} />
        ))}
      </Flex>

      {properties.length === 0 && (
        <Flex
          justifyContent="center"
          alignItems="center"
          flexDir="column"
          marginTop="5"
          marginBottom="5"
        >
          <Image src={noresult} alt="No Result Found" />
          <Text fontSize="2xl" marginTop="3">
            No Result Found.
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default Search;
