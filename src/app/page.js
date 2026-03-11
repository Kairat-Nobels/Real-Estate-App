"use client";
import Image from "next/image";
import Link from "next/link";
import { Flex, Box, Text, Button } from "@chakra-ui/react";
import { baseUrl, fetchApi } from "../../utils/fetchApi";
import { useState, useEffect } from "react";
import Property from "@/components/Property";
import img1 from '/assets/banner1.jpg';
import img2 from '/assets/banner2.png';
const Banner = ({
  purpose,
  title1,
  title2,
  desc1,
  desc2,
  buttonText,
  linkName,
  imageUrl,
}) => {
  return (
    <Flex flexWrap="wrap" justifyContent="center" alignItems="center" m="10">
      <Image src={imageUrl} width={700} height={400} alt="banner" />
      <Box p="5">
        <Text color="gray.500" fontSize="sm" fontWeight="medium">
          {purpose}
        </Text>
        <Text fontSize="3xl" fontWeight="bold">
          {title1} <br /> {title2}
        </Text>
        <Text fontSize="lg" paddingTop="3" paddingBottom="3" color="gray.700">
          {desc1} <br /> {desc2}
        </Text>
        <Button fontSize="xl" bg="green.300" color="white">
          <Link href={linkName}>{buttonText}</Link>
        </Button>
      </Box>
    </Flex>
  );
};

export default function Home() {
  const [propertiesForSale, setPropertiesForSale] = useState([]);
  const [propertiesForRent, setPropertiesForRent] = useState([]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const propertyForSale = await fetchApi(
          `${baseUrl}/search/property?location_external_id=5002&hitsPerPage=6&page=1&category=residential&purpose=for-sale&completionStatus=completed`
        );

        const propertyForRent = await fetchApi(
          `${baseUrl}/search/property?location_external_id=5002&hitsPerPage=6&page=1&category=residential&purpose=for-rent&completionStatus=completed`
        );

        console.log("sale:", propertyForSale);
        console.log("rent:", propertyForRent);

        setPropertiesForSale(propertyForSale?.datan?.hits || []);
        setPropertiesForRent(propertyForRent?.datan?.hits || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        console.error("Response data:", error?.response?.data);
      }
    };

    fetchProperties();
  }, []);

  return (
    <Box>
      <Banner
        purpose="RENT A HOME"
        title1="Rental Homes for"
        title2="Everyone"
        desc1="Explore Apartments, Villas, Homes"
        desc2="and more"
        buttonText="Explore Renting"
        linkName="/search?purpose=for-rent"
        imageUrl={img1}
      />
      <Flex flexWrap="wrap">
        {propertiesForRent.map((property) => (
          <Property property={property} key={property.externalID || property.id} />
        ))}
      </Flex>

      <Banner
        purpose="BUY A HOME"
        title1="Find, Buy & Own Your"
        title2="Dream Home"
        desc1="Explore Apartments, Villas, Homes"
        desc2="and more"
        buttonText="Explore Selling"
        linkName="/search?purpose=for-sale"
        imageUrl={img2}
      />
      <Flex flexWrap="wrap">
        {propertiesForSale.map((property) => (
          <Property property={property} key={property.externalID || property.id} />
        ))}
      </Flex>
    </Box>
  );
}
