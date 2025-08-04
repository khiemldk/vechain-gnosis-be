#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Starting Transaction Migration Setup...${NC}"

# Check if database is running
echo -e "${YELLOW}📡 Checking database connection...${NC}"

# Run migration
echo -e "${YELLOW}📦 Running migration...${NC}"
npm run migration:run

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Migration completed successfully!${NC}"
    
    # Run seeds
    echo -e "${YELLOW}🌱 Running seeds...${NC}"
    npm run seed:run:relational
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Seeds completed successfully!${NC}"
        echo -e "${GREEN}🎉 Transaction system is ready to use!${NC}"
    else
        echo -e "${RED}❌ Seeding failed!${NC}"
        exit 1
    fi
else
    echo -e "${RED}❌ Migration failed!${NC}"
    exit 1
fi

echo -e "${YELLOW}📋 Available endpoints:${NC}"
echo -e "  POST   /api/v1/transactions - Create transaction"
echo -e "  GET    /api/v1/transactions - List transactions with pagination"
echo -e "  GET    /api/v1/transactions/:id - Get transaction by ID"
echo -e "  GET    /api/v1/transactions/address/:address - Get transactions by address"
echo -e "  GET    /api/v1/transactions/signature/:signature - Get transaction by signature"
echo -e "  PATCH  /api/v1/transactions/:id - Update transaction"
echo -e "  DELETE /api/v1/transactions/:id - Delete transaction"
