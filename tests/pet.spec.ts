import { test, expect } from "@playwright/test";
import { PetCategory, PetRequest, PetTag } from "../src/models/requests/PetRequest";
import { PetApiResponse, PetResponse } from "../src/models/response/PetResponse";
import { PetService } from "../src/services/PetService";

const petService = new PetService();

function generatePetId(): number {
  return Date.now() + Math.floor(Math.random() * 100000);
}

function buildSamplePet(overrides: Partial<PetRequest> = {}): PetRequest {
  const id = overrides.id ?? generatePetId();
  return new PetRequest({
    id,
    name: `Buddy-${id}`,
    category: new PetCategory({ id: 1, name: "Dogs" }),
    photoUrls: ["https://example.com/dog.jpg"],
    tags: [new PetTag({ id: 1, name: "friendly" })],
    status: "available",
    ...overrides,
  });
}

test.describe("Swagger Petstore v3 - Pet API", () => {
  test("@Smoke - Add a new pet (POST /pet)", async () => {
    const pet = buildSamplePet();

    const response = await petService.addPet<PetResponse>(pet);

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(response.data.id).toBe(pet.id);
    expect(response.data.name).toBe(pet.name);
    expect(response.data.category?.name).toBe(pet.category?.name);
    expect(response.data.photoUrls).toEqual(pet.photoUrls);
    expect(response.data.tags?.[0]?.name).toBe(pet.tags?.[0]?.name);
    expect(response.data.status).toBe("available");

    await petService.deletePet(pet.id!);
  });

  test("Add a new pet with wrong api_key header returns 401 (POST /pet)", async () => {
    const pet = buildSamplePet();

    const response = await petService.addPet(pet, "wrong-api-key");

    expect(response.status, JSON.stringify(response.data)).toBe(401);
  });

  test("Get pet by ID (GET /pet/{petId})", async () => {
    const pet = buildSamplePet();
    await petService.addPet<PetResponse>(pet);

    const response = await petService.getPetById<PetResponse>(pet.id!);

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(response.data.id).toBe(pet.id);
    expect(response.data.name).toBe(pet.name);
    expect(response.data.status).toBe(pet.status);

    await petService.deletePet(pet.id!);
  });

  test("Get pet by non-existent ID returns 404 (GET /pet/{petId})", async () => {
    const nonExistentId = generatePetId() + 999999999;

    const response = await petService.getPetById(nonExistentId);

    expect(response.status).toBe(404);
  });

  test("Update an existing pet (PUT /pet)", async () => {
    const pet = buildSamplePet();
    await petService.addPet<PetResponse>(pet);

    const updatedPet = new PetRequest({
      ...pet,
      name: `${pet.name}-Updated`,
      status: "sold",
    });

    const response = await petService.updatePet<PetResponse>(updatedPet);

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(response.data.id).toBe(pet.id);
    expect(response.data.name).toBe(updatedPet.name);
    expect(response.data.status).toBe("sold");

    await petService.deletePet(pet.id!);
  });

  test("Find pets by status (GET /pet/findByStatus)", async () => {
    const response = await petService.findPetsByStatus<PetResponse[]>("available");

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    for (const pet of response.data) {
      expect(pet.status).toBe("available");
    }
  });

  test("Find pets by tags (GET /pet/findByTags)", async () => {
    const tagName = `tag-${generatePetId()}`;
    const pet = buildSamplePet({
      tags: [new PetTag({ id: 10, name: tagName })],
    });
    await petService.addPet<PetResponse>(pet);

    const response = await petService.findPetsByTags<PetResponse[]>(tagName);

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.data.some((p) => p.id === pet.id)).toBe(true);

    await petService.deletePet(pet.id!);
  });

  test("Update a pet with form query params (POST /pet/{petId})", async () => {
    const pet = buildSamplePet();
    await petService.addPet<PetResponse>(pet);

    const newName = `${pet.name}-FormUpdated`;
    const response = await petService.updatePetWithForm<PetResponse>(
      pet.id!,
      newName,
      "pending"
    );

    expect(response.status, JSON.stringify(response.data)).toBe(200);
    expect(response.data.name).toBe(newName);
    expect(response.data.status).toBe("pending");

    await petService.deletePet(pet.id!);
  });

  test("Upload an image for a pet (POST /pet/{petId}/uploadImage)", async () => {
    const pet = buildSamplePet();
    await petService.addPet<PetResponse>(pet);

    const dummyPngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const response = await petService.uploadImage<PetApiResponse>(
      pet.id!,
      dummyPngHeader,
      "pet-profile-photo"
    );

    expect(response.status, JSON.stringify(response.data)).toBe(200);

    await petService.deletePet(pet.id!);
  });

  test("Delete a pet with api_key header (DELETE /pet/{petId})", async () => {
    const pet = buildSamplePet();
    await petService.addPet<PetResponse>(pet);

    const deleteResponse = await petService.deletePet(pet.id!, "special-key");
    expect(deleteResponse.status, JSON.stringify(deleteResponse.data)).toBe(200);

    const getAfterDelete = await petService.getPetById(pet.id!);
    expect(getAfterDelete.status).toBe(404);
  });
});
